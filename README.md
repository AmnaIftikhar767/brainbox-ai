# BrainBox AI: AI Competition

Players teach a robot with pictures. When their model is ready, the Judge sends secret test
pictures to every screen at once, and each robot answers on its own. The best-trained robot wins.

## Pages
- `your-site.vercel.app`: the game (players)
- `your-site.vercel.app/judge.html`: Judge Console (start rounds, send test pictures, live scores, projector view)

## Setup on Vercel (once)
1. Upload all files to a GitHub repo (keep the `api` folder as a folder).
2. Vercel → Add New Project → import the repo → Deploy.
3. Vercel → Storage → connect the Upstash Redis database to this project (any prefix works).
4. Settings → Environment Variables → `DASHBOARD_PIN` = a PIN for the Judge (recommended).
5. Deployments → Redeploy.
No image API key is needed. Everything runs free.

## On the day
1. Judge opens judge.html and enters the PIN. Press "Reset everything" before the first group.
2. Players open the game link, type name, school and class, and press Start Training.
3. Judge presses "Round 1". Players label pictures, press Train Model, then "Yes, my model is ready".
4. Judge presses "Send" on secret pictures one by one (5 to 10 per round). Every robot answers live.
   Players who are not ready yet are locked automatically with what they taught so far.
5. Judge presses "Round 2", then "Round 3", the same way.
6. Judge presses "End competition": every screen shows the final score and rank.
Use "Projector view" to show the leaderboard without the answers. "CSV" downloads the results.
On a shared computer the next student presses "Next player" (or "Not you? Change player").

## Scoring
Each correct answer: 10 points + up to 10 for how sure the robot was, then ×1 / ×1.5 / ×2 for the round.
Wrong labels, traps in a box, and too few pictures all make the robot less sure or wrong.

## Change the pictures
Edit `api/_bank.js`: each round has `gallery` (pictures to teach with) and `tests` (secret pictures).
