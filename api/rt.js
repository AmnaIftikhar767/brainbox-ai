// BrainBox AI server. One address, many actions: /api/rt?a=<action>
// Players: round, state, join, ready, me.   Judge (needs PIN if DASHBOARD_PIN is set): judge, start, send, end, reset, remove.
// The robot's answers are worked out HERE from each player's saved training, so a page cannot fake them.
import { redis, redisPipe, pinOk } from "./_db.js";
import { ROUNDS, publicRound, predict, pointsFor } from "./_bank.js";

const K = { state: "rt:state", players: "rt:players", answers: "rt:answers" };
const NEW_STATE = { round: 0, phase: "lobby", tests: [], current: null, started: 0 };
const str = (v, n) => String(v ?? "").replace(/[<>]/g, "").trim().slice(0, n);
const okId = id => /^[a-z0-9-]{6,40}$/i.test(String(id || ""));
const parse = (v, d) => { try { return v ? JSON.parse(v) : d; } catch { return d; } };
const testById = tid => { for (let ri = 0; ri < ROUNDS.length; ri++) { const t = ROUNDS[ri].tests.find(x => x.id === tid); if (t) return { t, ri }; } return null; };

async function getState() { return parse(await redis(["GET", K.state]), { ...NEW_STATE }); }

// The robot of one player answers one test picture.
function answerFor(player, tid) {
  const hit = testById(tid); if (!hit) return null;
  const { t, ri } = hit;
  const tr = player.rounds && player.rounds[ri + 1];
  if (!tr || !tr.ready) return null;
  const g = ROUNDS[ri].gallery;
  const examples = Object.entries(tr.labels || {}).map(([id, label]) => { const it = g.find(x => x.id === id); return it ? { id, f: it.f, label } : null; }).filter(Boolean);
  const p = predict(examples, t.f);
  const correct = p.label === t.label;
  return { tid, round: ri + 1, label: p.label, conf: p.conf, nearest: p.nearest, correct, pts: pointsFor(ri, correct, p.conf), at: Date.now() };
}

function quality(ri, labels) {
  const g = ROUNDS[ri].gallery; let right = 0, traps = 0, n = 0;
  for (const [id, label] of Object.entries(labels)) {
    const it = g.find(x => x.id === id); if (!it) continue; n++;
    if (it.label === null) traps++; else if (it.label === label) right++;
  }
  return { count: n, quality: n ? Math.round(100 * right / n) : 0, traps };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const a = String(req.query.a || "");
  let b = req.body || {};
  if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = {}; } }
  try {
    // ---------- players ----------
    if (a === "round") {
      const r = Math.max(1, Math.min(ROUNDS.length, parseInt(req.query.r, 10) || 1));
      res.setHeader("Cache-Control", "public, max-age=300");
      return res.status(200).json(publicRound(r - 1));
    }
    if (a === "state") {
      const id = String(req.query.id || "");
      const st = await getState();
      const out = { round: st.round, phase: st.phase, testsSent: st.tests.length, rounds: ROUNDS.length, current: null };
      if (st.current) {
        const hit = testById(st.current);
        if (hit) out.current = { tid: hit.t.id, name: hit.t.name, emoji: hit.t.emoji, f: hit.t.f, round: hit.ri + 1, n: st.tests.length };
        if (okId(id)) out.answer = parse(await redis(["HGET", K.answers, `${id}|${st.current}`]), null);
      }
      return res.status(200).json(out);
    }
    if (a === "join" && req.method === "POST") {
      if (!okId(b.id)) return res.status(400).json({ error: "Bad id" });
      const old = parse(await redis(["HGET", K.players, b.id]), null);
      const p = { ...(old || { rounds: {}, joined: Date.now() }), id: b.id, name: str(b.name, 30) || "Player", cls: str(b.cls, 12), school: str(b.school, 60), seen: Date.now() };
      await redis(["HSET", K.players, b.id, JSON.stringify(p)]);
      return res.status(200).json({ ok: true, state: await getState() });
    }
    if (a === "ready" && req.method === "POST") {
      if (!okId(b.id)) return res.status(400).json({ error: "Bad id" });
      const r = parseInt(b.round, 10); if (!(r >= 1 && r <= ROUNDS.length)) return res.status(400).json({ error: "Bad round" });
      const ri = r - 1, classes = ROUNDS[ri].classes.map(c => c.id), ids = new Set(ROUNDS[ri].gallery.map(g => g.id));
      const labels = {};
      for (const [id, l] of Object.entries(b.labels || {})) if (ids.has(id) && classes.includes(l)) labels[id] = l;
      const [rawP, rawS] = await redisPipe([["HGET", K.players, b.id], ["GET", K.state]]);
      const p = parse(rawP, null); if (!p) return res.status(404).json({ error: "Join first" });
      const st = parse(rawS, { ...NEW_STATE });
      p.rounds = p.rounds || {};
      if (p.rounds[r] && p.rounds[r].ready) return res.status(200).json({ ok: true, already: true });
      p.rounds[r] = { labels, ready: true, readyAt: Date.now(), ...quality(ri, labels) };
      const cmds = [["HSET", K.players, b.id, JSON.stringify(p)]];
      // tests already sent in this round get answered now (player locked in late)
      for (const tid of st.tests) { const hit = testById(tid); if (hit && hit.ri === ri) { const ans = answerFor(p, tid); if (ans) cmds.push(["HSETNX", K.answers, `${b.id}|${tid}`, JSON.stringify(ans)]); } }
      await redisPipe(cmds);
      return res.status(200).json({ ok: true });
    }
    if (a === "me") {
      const id = String(req.query.id || "");
      const [rawP, rawA] = await redisPipe([["HGETALL", K.players], ["HGETALL", K.answers]]);
      const board = leaderboard(rawP, rawA);
      const i = board.findIndex(x => x.id === id);
      return res.status(200).json({ me: i >= 0 ? board[i] : null, rank: i + 1, players: board.length, top: board.slice(0, 5).map(({ name, cls, school, total }) => ({ name, cls, school, total })) });
    }

    // ---------- judge ----------
    if (["judge", "start", "send", "end", "reset", "remove"].includes(a)) {
      if (!pinOk(req)) return res.status(401).json({ error: "Wrong PIN" });
      if (a === "judge") {
        const [rawS, rawP, rawA] = await redisPipe([["GET", K.state], ["HGETALL", K.players], ["HGETALL", K.answers]]);
        const st = parse(rawS, { ...NEW_STATE });
        return res.status(200).json({ state: st, players: leaderboard(rawP, rawA, true), rounds: ROUNDS.map((r, i) => ({ round: i + 1, title: r.title, mult: r.mult, classes: r.classes, tests: r.tests.map(({ id, name, emoji, label }) => ({ id, name, emoji, label })) })), now: Date.now() });
      }
      if (a === "start" && req.method === "POST") {
        const r = parseInt(b.round, 10); if (!(r >= 1 && r <= ROUNDS.length)) return res.status(400).json({ error: "Bad round" });
        const st = await getState();
        const next = { ...st, round: r, phase: "training", current: null, started: Date.now() };
        await redis(["SET", K.state, JSON.stringify(next)]);
        return res.status(200).json({ ok: true, state: next });
      }
      if (a === "send" && req.method === "POST") {
        const hit = testById(String(b.tid || "")); if (!hit) return res.status(400).json({ error: "Unknown test" });
        const [rawS, rawP] = await redisPipe([["GET", K.state], ["HGETALL", K.players]]);
        const st = parse(rawS, { ...NEW_STATE });
        if (st.round !== hit.ri + 1) return res.status(400).json({ error: `This picture belongs to Round ${hit.ri + 1}. Start that round first.` });
        const cmds = [];
        for (let i = 1; i < (rawP || []).length; i += 2) {
          const p = parse(rawP[i], null); if (!p) continue;
          const ans = answerFor(p, hit.t.id); if (ans) cmds.push(["HSETNX", K.answers, `${p.id}|${hit.t.id}`, JSON.stringify(ans)]);
        }
        if (!st.tests.includes(hit.t.id)) st.tests.push(hit.t.id);
        st.current = hit.t.id; st.phase = "testing";
        cmds.push(["SET", K.state, JSON.stringify(st)]);
        await redisPipe(cmds);
        return res.status(200).json({ ok: true, state: st });
      }
      if (a === "end" && req.method === "POST") {
        const st = await getState(); st.phase = "finished"; st.current = null;
        await redis(["SET", K.state, JSON.stringify(st)]);
        return res.status(200).json({ ok: true, state: st });
      }
      if (a === "reset" && req.method === "POST") {
        await redisPipe([["DEL", K.players], ["DEL", K.answers], ["SET", K.state, JSON.stringify({ ...NEW_STATE })]]);
        return res.status(200).json({ ok: true });
      }
      if (a === "remove" && req.method === "POST") {
        await redis(["HDEL", K.players, String(b.id || "")]);
        return res.status(200).json({ ok: true });
      }
    }
    return res.status(400).json({ error: "Unknown action" });
  } catch (e) {
    return res.status(e.code === "NODB" ? 503 : 500).json({ error: e.message, code: e.code || "" });
  }
}

function leaderboard(rawP, rawA, withDetail = false) {
  const answers = {};
  for (let i = 0; i < (rawA || []).length; i += 2) {
    const [pid, tid] = String(rawA[i]).split("|"); const v = parse(rawA[i + 1], null); if (!v) continue;
    (answers[pid] = answers[pid] || {})[tid] = v;
  }
  const out = [];
  for (let i = 1; i < (rawP || []).length; i += 2) {
    const p = parse(rawP[i], null); if (!p) continue;
    const mine = answers[p.id] || {};
    const roundPts = ROUNDS.map((_, ri) => Object.values(mine).filter(x => x.round === ri + 1).reduce((s, x) => s + x.pts, 0));
    const correct = Object.values(mine).filter(x => x.correct).length;
    const row = { id: p.id, name: p.name, cls: p.cls, school: p.school, total: roundPts.reduce((a, b) => a + b, 0), roundPts, correct, answered: Object.keys(mine).length };
    if (withDetail) {
      row.rounds = Object.fromEntries(Object.entries(p.rounds || {}).map(([r, v]) => [r, { ready: v.ready, count: v.count, quality: v.quality, traps: v.traps, readyAt: v.readyAt }]));
      row.answers = mine;
    }
    out.push(row);
  }
  return out.sort((a, b) => b.total - a.total || b.correct - a.correct || a.name.localeCompare(b.name));
}
