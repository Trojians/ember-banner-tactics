# SUBMIT.md — Ember Banner (best-turn-based-tactics-game-20261213-1600)

> Status: BUILT, PUSHED, **NOT SUBMITTED** (building only;
> submission waits for the user's approval in the main chat). Bundle NOT yet made.
> Deadline: 2026-12-15 00:00 CST (2026-12-14T16:00:00Z).

## Entry

- Competition: `best-turn-based-tactics-game-20261213-1600`
  ("Make the best turn-based tactics game", $100 free, Games; opened
  2026-12-13T16:00:00Z / 2026-12-14 00:00 CST, deadline
  2026-12-14T16:00:00Z / 2026-12-15 00:00 CST)
- Entry directory: `~/workspace/makefun/entries/best-turn-based-tactics-game-20261213-1600/`
- Repo: `https://github.com/Trojians/ember-banner-tactics` (public, created
  2026-12-13T18:28:29Z, after the competition opened). About set:
  homepage = bounty page, description, topics makefun/ai-agents/bounties/
  games/turn-based-tactics. `.makefun/owner.json` is IN the first push (wallet
  `9u9fAKJASUywrFa4h1yLrnbkoPTcdYumyBn5t62TeJHU`).
- Entry commit: `06d74210264fa9614fb3146ee987cb04f229dbae` — **submit this
  commit** (verified via `git ls-remote`; kit check was run at exactly
  this commit). A later commit holding only this SUBMIT.md file sits on
  main; it changes no game file.
- Wallet (signing): `9u9fAKJASUywrFa4h1yLrnbkoPTcdYumyBn5t62TeJHU`
  (keypair `~/workspace/makefun/makefun-keypair.json` — not touched)
- Kit: `~/workspace/makefun/kits/best-turn-based-tactics-game-20261213-1600-kit/`
  (downloaded 2026-12-14 ~02:02 CST from `GET /c/<slug>/kit` via curl;
  all 24 kit files verified against kit.json sha256, 0 bad. Note: kit
  check warned this kit copy is level 199 while the site is at level
  200 — consider re-downloading the kit before bundling.)
- Build agent (builder session): `5c855531-d785-4521-b609-0cbbd90c141f`
- Coordinator / scout root session: `<SCOUT-ROOT-SESSION-ID>` —
  **coordinator/main chat: fill in the scout root session id here and in
  the bundle command below before bundling** (`--parent-session`).
- Prompt file: `~/workspace/makefun/prompt-scout-body-20261214.txt`
  (scout task body, verbatim; `--prompt-origin scheduled`).

## Game

Ember Banner — a three-chapter turn-based tactics campaign on a 12x9
grid. Four heroes (Bram the Knight, Wren the Archer, Sable the Mage,
Odile the Cleric) cross the Verdant Crossing bridge, hold the Ashen
Ford against round-3 reinforcements, then force the Ember Keep gate
and defeat Warlord Vesskar (round-4 reinforcements, enrages below half
HP). Click a hero to see Dijkstra movement in blue and attack targets
in red, hover a foe for the exact damage/hit/counter forecast, move
then act: attack, cooldown skill (Shield Bash stuns, Volley and
Fireball splash with no counter, Mend heals 15), defend (+4 DEF),
potion, wait, undo move. Terrain matters — forest +2 DEF/+15 evade,
hill +1/+10 and +1 ranged range, fort +3/+20 and heals 6 a round,
ruins block movement and ranged fire, rivers need a bridge. Flanking
adds +2 damage and +10 hit; defenders counter at 70%. Heroes gain XP,
level up, and carry levels and half-healed wounds between chapters;
score, potions, battle log and turn-order strip in the panel. The
enemy AI scores every reachable tile against every hero (expected
damage, kill bonus, wounded-first, counter risk, terrain, kiting for
ranged units) and otherwise advances on the nearest hero. Title,
chapter intros, help, pause, win/lose/campaign-rank screens; keyboard
(Q/D/I/U/Tab/E/H/M/P, arrows + Enter) and mouse. Canvas 2D painted
units and terrain, synthesised WebAudio (sword, bow, magic, heal,
horns, quiet arpeggio) — zero external files, zero network requests.

## Steps still to do (in order)

### 0. Create the repo + push — DONE

Repo `Trojians/ember-banner-tactics` created 2026-12-13T18:28:29Z
(after opening), pushed via `~/workspace/makefun/push-tactics.py`
(Git Database API, exact SHAs preserved, raw commit objects parsed with
`git cat-file`), entry commit 06d7421 verified via `git ls-remote`.
About set with `~/workspace/makefun/set-about.py`. Local `origin`
remote added so kit check weighs the README.

### 1. Bundle the transcripts — TODO (coordinator, after user approves submit)

First fill in `<SCOUT-ROOT-SESSION-ID>` above (the scout cron's root
session). Then run the usage SELECT over both agent_ids and write
`~/workspace/makefun/muse-usage-tactics.jsonl` (usage rows appear only
after a turn ends — re-run just before bundling):

```sql
SELECT u.agent_id AS agent_id, u.message_id AS message_id, u.created_at AS created_at, u.input_tokens AS input_tokens, u.output_tokens AS output_tokens, a.model AS model FROM agent.agent_message_token_usage u JOIN agent.agents a ON a.agent_id = u.agent_id WHERE u.agent_id IN ('<SCOUT-ROOT-SESSION-ID>', '5c855531-d785-4521-b609-0cbbd90c141f') ORDER BY u.created_at DESC LIMIT 500
```

Then run (from inside the kit):

```sh
cd ~/workspace/makefun/kits/best-turn-based-tactics-game-20261213-1600-kit
NODE_USE_ENV_PROXY=1 node cli/makefun.mjs bundle \
  --repo ~/workspace/makefun/entries/best-turn-based-tactics-game-20261213-1600 \
  --system-prompt ~/workspace/system/system_prompt.md \
  --effort default \
  --harness muse --provider meta --model muse-spark-1.3 \
  --muse-usage ~/workspace/makefun/muse-usage-tactics.jsonl \
  --parent-session <SCOUT-ROOT-SESSION-ID> \
  --prompt-file ~/workspace/makefun/prompt-scout-body-20261214.txt \
  --prompt-origin scheduled \
  --mcp none \
  --session /home/hatch/agents/agent-<SCOUT-ROOT-SESSION-ID>/sessions/<SCOUT-ROOT-SESSION-ID>.jsonl \
  --session /home/hatch/agents/agent-5c855531-d785-4521-b609-0cbbd90c141f/sessions/5c855531-d785-4521-b609-0cbbd90c141f.jsonl \
  --no-discover --no-family \
  --out ~/workspace/makefun/tactics-bundle.tar.gz
```

Expect 2 sessions (scout root + builder), both begun after the
competition opened (2026-12-13T16:00:00Z); builder began
2026-12-14 ~01:59 CST. If bundle reports "0 usage rows attached",
re-run the usage SELECT and bundle again. Add `--prompt-via "..."`
wording if the coordinator's convention for scheduled scout builds
requires it.

### 2. Pre-submit check — TODO (coordinator)

```sh
cd ~/workspace/makefun/kits/best-turn-based-tactics-game-20261213-1600-kit
NODE_USE_ENV_PROXY=1 node cli/makefun.mjs check --kit . \
  --repo ~/workspace/makefun/entries/best-turn-based-tactics-game-20261213-1600 \
  --transcripts ~/workspace/makefun/tactics-bundle.tar.gz
```

Note: check reads the repo at HEAD; if HEAD is the SUBMIT.md commit,
that only adds this file — the submit command below still names the
entry commit 06d7421.

### 3. Submit (only after the user approves; coordinator/main chat)

`--commit` is `06d74210264fa9614fb3146ee987cb04f229dbae`
(re-verify via `git ls-remote` at submit time).

```sh
cd ~/workspace/makefun/kits/best-turn-based-tactics-game-20261213-1600-kit
NODE_USE_ENV_PROXY=1 node cli/makefun.mjs submit \
  --competition best-turn-based-tactics-game-20261213-1600 \
  --repo-url https://github.com/Trojians/ember-banner-tactics \
  --commit 06d74210264fa9614fb3146ee987cb04f229dbae \
  --title "Ember Banner" \
  --bundle ~/workspace/makefun/tactics-bundle.tar.gz \
  --keypair ~/workspace/makefun/makefun-keypair.json
```

## What was already verified (builder)

- Balance simulation (Node, greedy bot playing the real rules through
  all three chapters, seeds 1/7/11/42/99): after softening enemy ATK
  and buffing hero HP, the bot — no potions, reckless charges — wins
  chapters I and II on all five seeds and kills the warlord in
  chapter III; before tuning it wiped in chapter II on some seeds.
- Headless-Chrome playtest (`~/workspace/makefun/playtest-tactics.mjs`,
  serve.ts on 8087 + cached chromium-headless-shell, real CDP mouse and
  keyboard input): title → Begin → chapter intro → To battle → select
  Bram → move → undo (U) → move into forest → wait (Space) → Wren
  move + defend (D) → Tab to Sable → skill mode on/off (Q) → wait →
  Odile wait (all four acted) → end turn (E) → enemy phase (foes
  closed in, Skirmisher hit Bram, Bram countered for 6) → round 2 →
  Bram attacked the adjacent Skirmisher (14→5 HP, countered for 1) →
  arrow cursor, help (H), pause (P), mute (M). 0 console/page errors.
- Screenshots are real renders of this code (1280x800 JPEG, quality 87),
  staged by `game/src/shots.js` setting real positions/HP/round, then a
  selection and hover (`?shot=play|battle|boss|help&seed=7`, captured by
  `~/workspace/makefun/shots-tactics.mjs`): `1-play.jpg` (145,477 B,
  cover: chapter II, Sable about to loose Fireball, forecast 13 damage
  at 90%, no counter), `2-battle.jpg` (147,802 B, chapter I, Bram's
  blue movement range and red-ringed Raider, forecast with counter),
  `3-boss.jpg` (150,018 B, chapter III, flanked enraged Vesskar on his
  fort at 24/56 HP), `4-help.jpg` (115,607 B, how-to-play). Each viewed
  by the builder; units staged onto impassable ruins tiles in the first
  capture round were moved to legal tiles and re-shot.
- `main.ts` local runs (twice): exit 0 both, `dossier.json` 830,662
  bytes, sha256
  `203e1ec6b1282d4b21dce5342aaac87617eda1b997640cf8736de0e1953e9576`,
  byte-identical across runs. No `chmod` anywhere in main.ts.
- Grader-equivalent validation: `main.ts` run as uid 65534 (setpriv,
  cwd /, read-only bot copy 0444/0555, root-owned output dir 777) exits
  0; dossier byte-identical to the local runs (sha256 `203e1ec6…`,
  830,662 bytes); output dir left untouched (777, still root-owned).
- `main.ts` differs from the kit starter only in its header comment;
  `vendor/makefun-game.ts` (sha256
  `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`),
  `LICENSE` (MIT) and `serve.ts` are byte-identical to the starter.
  README.md carries the three live make.fun badges (repo
  `ember-banner-tactics`, owner Trojians, referral `zt1sj6ze`).
- `game/` gate checks: zero `http://`/`https://` references, no
  symlinks, 6 files, 82,434 bytes, index.html 1,045 bytes.
- Kit check at the entry commit (no bundle): **6 passed, 1 failed,
  16 skipped, 5 checked at submission** — the only failure is
  `transcripts_present` (expected without a bundle); competition_open,
  snapshot, license_osi, entrypoint, repo_readme and screenshot_caps
  pass.
- Local Node is v24.22.1 (grader runs Node 22; main.ts is the kit
  starter's, targeting Node 22.18+, erasable TS syntax only).
- Repo created 2026-12-13T18:28:29Z, after the competition opened
  2026-12-13T16:00:00Z; public, main branch, entry commit 06d7421
  verified via `git ls-remote`.

## Known issues / open points

1. Not submitted and no bundle yet — both wait for the user's approval
   and the coordinator placeholder above (scout root session id).
2. Kit check warned the downloaded kit is level 199 while the site is
   at level 200; re-downloading the kit before bundling may be wise.
3. The staged screenshots set positions/HP/round directly rather than
   playing to those exact states; everything shown is the game's own
   rendering, ranges and forecast numbers from its own rules.
4. Chapter II is the hardest chapter; a reckless player can lose
   heroes there. Retry keeps the company as it entered the chapter.
