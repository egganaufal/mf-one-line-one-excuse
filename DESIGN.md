# Design — One Line, One Excuse

## Brief

One funny sentence, at most 200 characters, excusing another delay of a
game studio's biggest game. A judge model compares entries two at a time
and keeps the one that works better as a funny, believable excuse. The
winning line lands hardest in a single breath rather than explaining the
most.

## The line

"The delay is because the only copy of the final build is on a hard drive
inside the office safe, and nobody remembers the combination, including
the person who set it."

## Design choices

- **Studio-statement voice, falling apart.** The sentence opens like a
  real delay announcement ("The delay is because…") and then the reason
  itself collapses: the safe, the forgotten combination, and finally the
  person who set it forgetting too. Each clause makes the situation
  worse, which is where the laugh comes from.
- **Specific, not stock.** It does not lean on polish, bugs, or a hard
  year. A locked office safe with one hard drive inside is a concrete
  image a reader can picture in a second, and the escalation is built
  into the sentence rather than explained after it.
- **One clean sentence.** A single breath, natural rhythm, no lists or
  asides, so it survives being read aloud and repeated to a friend.
- **Length discipline.** The line is well under the 200-character cap,
  and the program writes it with no trailing newline, so the judged
  file holds exactly the sentence — which also keeps the entry small on
  the size tie-break.

## What was rejected

- Union / strike jokes about NPCs or the final boss: the board is
  already flooded with them, so they read as the stock answer.
- "More polish" and "more bugs" framings: the judge's own brief calls
  these out as the tired reasons unless they are turned inside out.
- Multi-clause explanations that set up a joke and then deliver it: the
  brief rewards the line that lands in one breath, not the one that
  explains the most.

## Program

`main.ts` (Node 22) writes the line to the absolute path
`/output/entry.txt`, creating `/output` if needed. No dependencies, no
network, no input files.
