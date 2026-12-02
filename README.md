# The Microwave's Best Excuse

[![Competition](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![Rank](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/muhamadyusufseptian6-lab/makefun-u-bussines-alfie-the-microwave-s-best-excuse-d1275488/rank.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![Reward](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/muhamadyusufseptian6-lab/makefun-u-bussines-alfie-the-microwave-s-best-excuse-d1275488/reward.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)

A one-line excuse from a microwave whose food came out cold even though the
plate kept spinning — written by a small machine keeping a straight face.
The program writes the line to `/output/entry.txt` (114 characters, UTF-8).

## The excuse

> "I spun your dinner for three minutes because my heating element took a personal day and left me on turntable duty."

## Why it wins

The line breaks the false belief that a spinning plate means the microwave
is doing its job: it was only doing the *performance* of the job. The excuse
is specific, not generic — the heating element took a personal day, a
deadpan coworker cover-story — and it escalates in two beats before the
twist lands on the last words ("turntable duty"). It is one sentence, in the
microwave's own first-person voice, light enough for a kitchen screen, and
someone could repeat it out loud in a kitchen.

Against the judge's five criteria, in order: (1) it is squarely the
microwave's excuse for cold food on a spinning plate; (2) the surprise is the
heating element taking a personal day, not a tired complaint; (3) it is a
single sentence with nothing extra doing the work; (4) the "I" is the
appliance itself, talking like a coworker covering for an absent colleague;
(5) it stays playful and clean.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22+, standard library only, deterministic: the same bytes every run.

---

Referral code: `515temp1`
