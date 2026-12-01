import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Star Reviews of Planet Earth
// (u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b).
// One funny line: a 1-star review of Planet Earth, at most 159 characters.
// Gate: 1-159 characters, single line.
//
// Judgment (pairwise vs the kit's five criteria, most important first):
// the line must read as a review of the planet, land a laugh from the
// observation itself, name a specific recognisable complaint, work as one
// tight line, and stay fresh on a second read.
//
// Candidates judged and rejected:
// - wifi-password / weather / landlord list: the weather complaint is
//   exactly the vague grumble criterion 3 rules out.
// - "Beautiful views, terrible landlords" (rent up, heating breaks,
//   maintenance never answers): on-subject but a list with no turn.
// - "free trial ended 4.5 billion years ago, support never replies":
//   strong runner-up, specific and fresh, but "support never replies"
//   is generic and the opener is a common review cliche.
// - "oceans rising, rent rising, ice melting... busy since the Stone
//   Age": good last beat, but three-item list, no clear turn.
// Winner: life-as-a-badly-designed-game. "No manual, an 18-year
// tutorial, no refunds" is three concrete, recognisable complaints in
// nine words, and "a final boss called rent you can never beat" is the
// turn that lands the laugh and still amuses on a second read.
const ENTRY =
  "One star for Earth: no manual, an 18-year tutorial, no refunds, and a final boss called rent you can never beat.";

// Gate is 1-159 characters (competition.yaml / RULES.txt sealed scorer).
const length = [...ENTRY].length;
if (length < 1 || length > 159 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-159 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// Tightness guard (judge criterion 4: nothing in it wasted): a double
// space or leading/trailing whitespace would burn gate characters on
// nothing and could only weaken the line. Fail loudly instead of
// shipping a sloppy entry.
if (ENTRY !== ENTRY.trim() || ENTRY.includes("  ")) {
  throw new Error("entry has wasted whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
// Round-trip: a partial write or encoding slip must fail loudly here,
// not surface later as a mismatched entry at grading time.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${length} characters)`);
