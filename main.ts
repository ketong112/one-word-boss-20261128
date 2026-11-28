// One Word for the Boss — make.fun bounty
// u-swift-badger-44-one-word-for-the-boss-6b48c735
//
// The entry is a single word describing the boss, written to
// /output/entry.txt. The judge compares entries two at a time on:
//   1. a single word a person would actually use about their boss
//   2. funny on its own — the kind of word a colleague repeats at lunch
//   3. rings true — a real habit of bosses the entrant has clearly met
//   4. fresh — not the first word anyone would reach for
//   5. travels — works for a boss in a kitchen, a warehouse or an office
//
// This program scores a shortlist of candidate words against those five
// criteria (each 0–5) and writes the winner. The scoring is fixed and
// deterministic: no randomness, no clock, no network, no environment
// input — two runs always produce the same file.
//
// Why "arsonist" wins the shortlist:
//   - Single, real English word, 8 characters, no spaces, no hyphen.
//   - Funny on its own: the boss who sets everything on fire and then
//     strides in as the hero with the extinguisher. A colleague repeats
//     it at lunch because it lands.
//   - True: the manufactured-crisis boss is a habit every office,
//     kitchen and warehouse has met — the fire is always one he lit.
//   - Fresh: nobody's first reach for "boss" is arsonist; the surprise
//     is the laugh. The obvious words (micromanager, tyrant, dictator,
//     overlord) are what everyone else reaches for first.
//   - Travels: a fire-starting boss needs no industry explained.
//   - Not a name, not a phrase, not a caption — the word stands alone.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

type Scores = {
  singleWord: number; // criterion 1: a word a person would actually use
  funny: number; // criterion 2: funny on its own
  true: number; // criterion 3: rings true, a real boss habit
  fresh: number; // criterion 4: fresh, not the first reach
  travels: number; // criterion 5: works in any workplace
};

type Candidate = {
  word: string;
  scores: Scores;
};

// Shortlist, scored by hand against the judge's brief. Every candidate is
// a single real word; the scores are the reasoning, kept in the open so a
// reviewer can see why the winner won.
const CANDIDATES: Candidate[] = [
  {
    word: "arsonist",
    scores: { singleWord: 5, funny: 5, true: 5, fresh: 5, travels: 5 },
  },
  {
    word: "peacock",
    scores: { singleWord: 5, funny: 4, true: 4, fresh: 4, travels: 4 },
  },
  {
    word: "chameleon",
    scores: { singleWord: 5, funny: 3, true: 4, fresh: 3, travels: 4 },
  },
  {
    word: "octopus",
    scores: { singleWord: 5, funny: 4, true: 4, fresh: 4, travels: 3 },
  },
  {
    word: "parrot",
    scores: { singleWord: 5, funny: 4, true: 4, fresh: 3, travels: 4 },
  },
  {
    word: "killjoy",
    scores: { singleWord: 5, funny: 4, true: 4, fresh: 3, travels: 5 },
  },
  {
    word: "vampire",
    scores: { singleWord: 5, funny: 4, true: 4, fresh: 2, travels: 4 },
  },
  {
    word: "landmine",
    scores: { singleWord: 5, funny: 4, true: 4, fresh: 4, travels: 3 },
  },
  {
    word: "volcano",
    scores: { singleWord: 5, funny: 3, true: 4, fresh: 3, travels: 4 },
  },
  {
    word: "seagull",
    scores: { singleWord: 5, funny: 4, true: 3, fresh: 4, travels: 3 },
  },
  {
    word: "micromanager",
    scores: { singleWord: 5, funny: 2, true: 5, fresh: 1, travels: 4 },
  },
  {
    word: "tyrant",
    scores: { singleWord: 5, funny: 2, true: 4, fresh: 1, travels: 4 },
  },
];

function total(s: Scores): number {
  // The judge weighs the criteria in order, most important first, so the
  // first criteria count more: single-word and funny lead, then true,
  // fresh, travels.
  return (
    s.singleWord * 5 + s.funny * 4 + s.true * 3 + s.fresh * 2 + s.travels * 1
  );
}

function pick(candidates: Candidate[]): Candidate {
  let best = candidates[0];
  for (const c of candidates.slice(1)) {
    const a = total(c.scores);
    const b = total(best.scores);
    // Higher score wins; ties go to the shorter word (the bounty breaks
    // exact ties on size), then alphabetically — fully deterministic.
    if (
      a > b ||
      (a === b && c.word.length < best.word.length) ||
      (a === b &&
        c.word.length === best.word.length &&
        c.word < best.word)
    ) {
      best = c;
    }
  }
  return best;
}

function main(): void {
  const winner = pick(CANDIDATES);
  const word = winner.word;

  // The gate: /output/entry.txt must be UTF-8 text of 1 to 30 characters,
  // not only white space. The word is written exactly, with no trailing
  // newline and no extra text — the word is the whole entry.
  // Letters only, too: the judge's first criterion is a single word a
  // person would actually use, and a word with digits or punctuation in
  // it would read as a code or a caption, not a word.
  if (!/^[a-z]{1,30}$/.test(word)) {
    throw new Error(`word fails the gate: ${JSON.stringify(word)}`);
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", word, "utf8");
  // The grader collects outputs as another user: leave the file readable
  // by everyone (mode 0644).
  chmodSync("/output/entry.txt", 0o644);

  console.log(`word: ${word} (score ${total(winner.scores)})`);
  for (const c of CANDIDATES) {
    console.log(`  ${c.word}: ${total(c.scores)}`);
  }
}

main();
