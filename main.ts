// One Line, Anyone: Advice for a Fresh Start
//
// The whole entry is a single sentence. This program's only job is to
// check that sentence against the contest gate (one sentence, plain
// words, at most 120 characters) and write it to /output/entry.txt
// exactly as drafted, every run, with no variation.
// (A drawer counts. So does the walk. That is rather the point.)

import * as fs from "node:fs";
import * as path from "node:path";

interface EntrySettings {
  sentence: string;
  outputDir: string;
  outputName: string;
  maxCharacters: number;
}

const settings: EntrySettings = {
  sentence:
    "Start smaller than feels dignified: one drawer, one walk, one honest email, and let proof do the encouraging.",
  outputDir: "/output",
  outputName: "entry.txt",
  maxCharacters: 120,
};

function countSentences(text: string): number {
  const terminators = text.match(/[.!?]+(?=\s|$)/g);
  return terminators === null ? 0 : terminators.length;
}

function validate(candidate: string, limit: number): string[] {
  const problems: string[] = [];
  if (candidate.trim().length === 0) {
    problems.push("the entry is empty");
  }
  if (candidate.length > limit) {
    problems.push(
      `the entry runs ${candidate.length} characters, over the ${limit} allowed`,
    );
  }
  if (candidate.includes("\n")) {
    problems.push("the entry must stay on one line");
  }
  const sentences = countSentences(candidate);
  if (sentences !== 1) {
    problems.push(`the entry holds ${sentences} sentences, not one`);
  }
  return problems;
}

function publish(text: string, directory: string, name: string): string {
  fs.mkdirSync(directory, { recursive: true });
  const destination = path.join(directory, name);
  fs.writeFileSync(destination, text, "utf8");
  return destination;
}

function main(): void {
  const complaints = validate(settings.sentence, settings.maxCharacters);
  if (complaints.length > 0) {
    for (const complaint of complaints) {
      console.error(`refusing to write entry: ${complaint}`);
    }
    process.exitCode = 1;
    return;
  }
  const written = publish(
    settings.sentence,
    settings.outputDir,
    settings.outputName,
  );
  console.log(
    `wrote ${settings.sentence.length} characters to ${written}`,
  );
}

main();
