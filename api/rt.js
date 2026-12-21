// BrainBox AI server. One address, many actions: /api/rt?a=<action>
// Players: round, state, join, ready, me.   Judge (needs PIN if DASHBOARD_PIN is set): judge, start, end, reset, remove.
// Self-paced: once the Judge presses Start, every player trains a round, locks the model, and the server
// tests it on all secret pictures of that round straight away. The answers are worked out HERE from the
// player's saved training, so a page cannot fake them.
import { redis, redisPipe, pinOk } from "./_db.js";
import { ROUNDS, publicRound, predict, pointsFor } from "./_bank.js";

const K = { state: "rt:state", players: "rt:players", answers: "rt:answers" };
const NEW_STATE = { phase: "open", started: 0 };   // no Judge Start needed: every player starts on their own
const str = (v, n) => String(v ?? "").replace(/[<>]/g, "").trim().slice(0, n);
const okId = id => /^[a-z0-9-]{6,40}$/i.test(String(id || ""));
const parse = (v, d) => { try { return v ? JSON.parse(v) : d; } catch { return d; } };
const doneRounds = p => Object.keys((p && p.rounds) || {}).filter(r => p.rounds[r].ready).map(Number).sort((a, b) => a - b);
const nextRound = p => { const d = new Set(doneRounds(p)); for (let r = 1; r <= ROUNDS.length; r++) if (!d.has(r)) return r; return 0; };

async function getState() { return parse(await redis(["GET", K.state]), { ...NEW_STATE }); }

// Test a player's trained model on every secret picture of one round.
function testRound(ri, labels) {
  const g = ROUNDS[ri].gallery;
  const examples = Object.entries(labels).map(([id, label]) => { const it = g.find(x => x.id === id); return it ? { id, f: it.f, label } : null; }).filter(Boolean);
  return ROUNDS[ri].tests.map(t => {
    const p = predict(examples, t.f), correct = p.label === t.label;
    return { tid: t.id, round: ri + 1, name: t.name, emoji: t.emoji, truth: t.label, label: p.label, conf: p.conf, nearest: p.nearest, correct, pts: pointsFor(ri, correct, p.conf) };
  });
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
      const [rawS, rawP] = await redisPipe([["GET", K.state], ["HGET", K.players, okId(id) ? id : "-"]]);
      const st = parse(rawS, { ...NEW_STATE }), p = parse(rawP, null);
      return res.status(200).json({ phase: st.phase === "finished" ? "finished" : "open", rounds: ROUNDS.length, known: !!p, done: doneRounds(p), next: p ? nextRound(p) : 1 });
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
      const ri = r - 1;
      const [rawP, rawS] = await redisPipe([["HGET", K.players, b.id], ["GET", K.state]]);
      const p = parse(rawP, null); if (!p) return res.status(404).json({ error: "Join first" });
      const st = parse(rawS, { ...NEW_STATE });
      p.rounds = p.rounds || {};
      if (p.rounds[r] && p.rounds[r].ready) {   // already tested: give back the same results
        return res.status(200).json({ ok: true, already: true, results: testRound(ri, p.rounds[r].labels || {}), next: nextRound(p) });
      }
      if (st.phase === "finished") return res.status(409).json({ error: "The competition has ended." });
      if (nextRound(p) !== r) return res.status(409).json({ error: `Finish Round ${nextRound(p)} first.` });
      const classes = ROUNDS[ri].classes.map(c => c.id), ids = new Set(ROUNDS[ri].gallery.map(g => g.id));
      const labels = {};
      for (const [id, l] of Object.entries(b.labels || {})) if (ids.has(id) && classes.includes(l)) labels[id] = l;
      if (!classes.every(c => Object.values(labels).includes(c))) return res.status(400).json({ error: "Put at least one picture in every box." });
      p.rounds[r] = { labels, ready: true, readyAt: Date.now(), ...quality(ri, labels) };
      const results = testRound(ri, labels);
      const cmds = [["HSET", K.players, b.id, JSON.stringify(p)]];
      for (const x of results) cmds.push(["HSETNX", K.answers, `${b.id}|${x.tid}`, JSON.stringify({ tid: x.tid, round: r, label: x.label, conf: x.conf, correct: x.correct, pts: x.pts, at: Date.now() })]);
      await redisPipe(cmds);
      return res.status(200).json({ ok: true, results, next: nextRound(p) });
    }
    if (a === "me") {
      const id = String(req.query.id || "");
      const [rawP, rawA] = await redisPipe([["HGETALL", K.players], ["HGETALL", K.answers]]);
      const board = leaderboard(rawP, rawA);
      const i = board.findIndex(x => x.id === id);
      return res.status(200).json({ me: i >= 0 ? board[i] : null, rank: i + 1, players: board.length, top: board.slice(0, 5).map(({ name, cls, school, total }) => ({ name, cls, school, total })) });
    }

    // ---------- judge ----------
    if (["judge", "start", "end", "reset", "remove"].includes(a)) {
      if (!pinOk(req)) return res.status(401).json({ error: "Wrong PIN" });
      if (a === "judge") {
        const [rawS, rawP, rawA] = await redisPipe([["GET", K.state], ["HGETALL", K.players], ["HGETALL", K.answers]]);
        const st = parse(rawS, { ...NEW_STATE }); if (st.phase !== "finished") st.phase = "open";
        return res.status(200).json({ state: st, players: leaderboard(rawP, rawA, true), rounds: ROUNDS.map((r, i) => ({ round: i + 1, title: r.title, mult: r.mult, tests: r.tests.length })), now: Date.now() });
      }
      if (a === "start" && req.method === "POST") {
        const st = await getState();
        const next = { ...st, phase: "open", started: st.started || Date.now() };
        await redis(["SET", K.state, JSON.stringify(next)]);
        return res.status(200).json({ ok: true, state: next });
      }
      if (a === "end" && req.method === "POST") {
        const st = await getState(); st.phase = "finished"; st.ended = Date.now();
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
    const mine = Object.values(answers[p.id] || {});
    const roundPts = ROUNDS.map((_, ri) => mine.filter(x => x.round === ri + 1).reduce((s, x) => s + x.pts, 0));
    const roundOk = ROUNDS.map((_, ri) => mine.filter(x => x.round === ri + 1 && x.correct).length);
    const correct = mine.filter(x => x.correct).length;
    const row = { id: p.id, name: p.name, cls: p.cls, school: p.school, total: roundPts.reduce((a, b) => a + b, 0), roundPts, roundOk, correct, answered: mine.length, done: doneRounds(p).length, next: nextRound(p) };
    if (withDetail) row.rounds = Object.fromEntries(Object.entries(p.rounds || {}).map(([r, v]) => [r, { ready: v.ready, count: v.count, quality: v.quality, traps: v.traps, readyAt: v.readyAt }]));
    out.push(row);
  }
  return out.sort((a, b) => b.total - a.total || b.correct - a.correct || a.name.localeCompare(b.name));
}
