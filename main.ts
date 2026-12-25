import { mkdirSync, writeFileSync } from "node:fs";

// The router speaks in first person: deadpan, specific, and faintly haunted
// by the one device every home network fears. The punchline ("my name")
// is saved for the final two words so the excuse lands on a single read.
const entry =
  "Sorry, I rebooted mid-call to escape your printer — it's been screaming for cyan since 2019 and just learned my name.";

const MAX_CHARS = 160;

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("entry must not be blank");
  if (text.length > MAX_CHARS)
    throw new Error(`entry is ${text.length} chars, limit is ${MAX_CHARS}`);
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (text !== text.trim()) throw new Error("entry must not have padding");
  // The gate counts characters, but the tie-break counts bytes: keep the
  // UTF-8 size honest too, em dash included.
  if (new TextEncoder().encode(text).length > MAX_CHARS + 2)
    throw new Error("entry is too large in UTF-8 bytes");
  // The excuse must stay on subject: a router, a dropped call, a culprit.
  for (const keyword of ["rebooted", "mid-call", "printer"]) {
    if (!text.includes(keyword))
      throw new Error(`entry must mention "${keyword}"`);
  }
}

validate(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
