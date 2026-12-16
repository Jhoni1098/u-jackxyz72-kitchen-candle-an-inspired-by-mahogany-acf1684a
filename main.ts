// Kitchen candle: an original inspired-by recipe from public notes only.
// Draft reasoning: keep the woody notes dominant, lavender as a small lift,
// and make every amount weighable on a kitchen scale.
// Revision: the first draft ran 1184 chars, over the 1000 cap, so I cut
// repeated explanation, kept every required amount and step, and used the
// saved space for trimming the wick before lighting, which first-timers miss.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const waxGrams = 200;
const fragranceGrams = 16; // 8% of the wax weight
const blend = [
  ["rich mahogany", 6],
  ["black teakwood", 5],
  ["dark oak", 3],
  ["frosted lavender", 2],
] as const;

const blendTotal = blend.reduce((sum, [, grams]) => sum + grams, 0);
if (blendTotal !== fragranceGrams) throw new Error("blend does not add up");
if (fragranceGrams / waxGrams !== 0.08) throw new Error("load is not 8%");

const entry = `Mahogany Teakwood, kitchen version (my inspired-by blend, not the brand formula)

One candle, 280 ml heat-safe jar, about 75 mm across.
Need: 200 g soy wax flakes; 16 g fragrance oil (8% of the wax weight): rich mahogany 6 g, black teakwood 5 g, dark oak 3 g, frosted lavender 2 g; one ECO 10 cotton wick; scale, jug, thermometer.

1. Stick the wick in the jar centre, held straight with a peg across the top.
2. Melt wax in the jug in a pan of simmering water, never direct flame. Heat to 80-85 C, stirring, until clear.
3. Remove from the water, cool to 60 C, add all 16 g fragrance, and stir slowly for 2 minutes so it binds.
4. Pour gently at 55-60 C, leaving 1 cm headspace, wick still centred.
5. Set overnight undisturbed, lid on, cure 10 days before first burn. Trim wick to 5 mm before lighting.

Safety: burn on a heatproof surface, never unattended, away from curtains, kids and pets, max 4 hours at a time, and stop when 1 cm of wax remains.`;

const chars = [...entry].length;
if (chars < 1 || chars > 1000) throw new Error(`entry is ${chars} chars, limit 1000`);
if (!entry.trim()) throw new Error("entry is blank");
for (const note of ["rich mahogany", "black teakwood", "dark oak", "frosted lavender"]) {
  if (!entry.toLowerCase().includes(note)) throw new Error(`missing note: ${note}`);
}

const out = process.env.OUTPUT_PATH || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
console.log(`wrote ${chars} chars to ${out}`);
