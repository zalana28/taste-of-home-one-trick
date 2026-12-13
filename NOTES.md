# Notes — Taste of Home: One Line, One Trick

Competition: u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4 ($2, deadline 2026-12-14T21:20Z)
Repo (parent creates/uploads): zalana28/taste-of-home-one-trick

## The line (194 characters)

Mum's sambal terasi: dry-toast the shrimp paste until it's smoky and the neighbours knock to complain, then pound it hot with raw chillies, tomato and lime — if no eyes water, it isn't home yet.

## Why it should win

- Mouth-watering first: smoky toasted shrimp paste, raw chillies, tomato and lime — you can smell it before you finish reading.
- Humour that grows out of the cooking: the neighbours knocking to complain is the doneness cue, and watering eyes are the family quality test — no bolted-on joke.
- One specific, doable trick: dry-toast the terasi first, then pound it *hot* with the raw ingredients (order + temperature), instead of pounding everything raw or frying the finished sambal.
- Distinct angle: avoids the already-submitted kerisik rendang/Eid, lard-garlic fried rice, and vinegar chicken soup lines.
- Sounds like a person at their own table: one natural utterance, named dish up front.

## Verification

- Ran `OUTPUT_DIR=/tmp/toh1 node main.ts` and `OUTPUT_DIR=/tmp/toh2 node main.ts` (Node v24.22.1 locally; code is stdlib-only Node 22-compatible TypeScript).
- Both runs printed "wrote 194-character line"; `cmp` confirmed the two entry.txt files are byte-identical.
- entry.txt: 197 bytes, 194 code points for the line (195 including the trailing newline) — inside the 1–200 gate either way; valid UTF-8; not only whitespace.
- main.ts has a genuine second pass: `reviseLine()` normalises whitespace and enforces code-point length 1–200, non-whitespace, and dish-before-trick structure before writing; it throws rather than write an invalid entry. Default output dir is `/output`; `OUTPUT_DIR` only overrides for local tests.

## Files

- main.ts (2063 bytes)
- README.md (1705 bytes) — requirements template, full badge URLs with zalana28/taste-of-home-one-trick, plain https://make.fun/ link (no referral code known)
- LICENSE (1069 bytes) — full MIT, copyright Zaki Maulana 2026
- .makefun/owner.json (57 bytes)
- NOTES.md (this file)

Not bundled/checked/submitted — parent handles repo creation, bundle, check, and submit.
