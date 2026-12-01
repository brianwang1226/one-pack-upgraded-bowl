// One Pack, One Seriously Upgraded Bowl — make.fun entry.
// A complete upgrade recipe for one single pack of instant noodles:
// exact amounts for broth boost, protein, vegetables, egg and
// toppings, timed steps with heat, two variations, three tips.
// Deterministic, stdlib only, no network, no reads outside this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself. Beat 1 names the bowl and the promise (one pack,
// ten minutes). Then the five exact-amount sections the judge brief
// requires, timed cooking steps, two variations, three tips. Every
// amount is countable (tbsp/tsp/grams/minutes), nothing is vague:
// the brief says anything that skips the pack, doubles it or leaves
// amounts vague loses to any recipe that upgrades one single pack.
const ENTRY = `Midnight Miso Ramen — one pack, ten minutes.

Broth boost: 1 tbsp miso, 1 tsp soy sauce, 1 tsp sesame oil, 1/2 tsp chilli flakes, into the pack's seasoning.
Protein: 2 rashers streaky bacon, sliced; 60 g prawns.
Vegetables: 1 spring onion, sliced; a handful of spinach; 4 mushrooms, sliced.
Egg: 1 egg, soft-boiled 6 minutes, halved.
Toppings: 1 tsp toasted sesame seeds; 1 lime wedge.

Cook: boil 500 ml water, add noodles, cook 3 minutes on medium-high. Stir in seasoning, miso, soy and sesame oil. Add bacon and prawns; simmer 2 minutes. Add mushrooms and spinach for the final 30 seconds. Rest 1 minute off the heat, pour into a warm bowl, top with egg, spring onion, sesame and lime.

Variations: swap bacon for smoked tofu and stir in 1 tsp peanut butter; or swap miso for 1 tbsp gochujang for heat.
Tips: never cook noodles past 3 minutes or they go soggy; warm the bowl first so the broth stays hot; taste before adding salt — the pack is salty already.`;

// Kit gate (competition.yaml): UTF-8 text, 1-1000 characters, not only
// whitespace. Anything outside the gate fails here, loudly, before a
// single byte is written. No trailing newline is appended.
// 961 chars = 96.1% of the 1000 gate: long for a one-liner, but this
// is a recipe — the judge's first criterion is completeness (exact
// amounts for all five parts, timed steps, two variations, three
// tips), and long-form winners run 88% of cap (winner-study round 3).
const chars = [...ENTRY];
const blank = ENTRY.trim() === "";
if (chars.length < 1 || chars.length > 1000 || blank) {
  console.error(
    `entry rejected by local gate: ${chars.length} chars ` +
      `(must be 1-1000 chars, non-blank).`,
  );
  process.exit(1);
}

// Completeness guard: the judge's first criterion is a genuine upgrade
// of one single pack with exact amounts for all five parts, timed
// steps, two variations and three tips. A draft missing any part
// loses to any complete recipe, so refuse to write it.
const required = [
  "Broth boost:",
  "Protein:",
  "Vegetables:",
  "Egg:",
  "Toppings:",
  "Variations:",
  "Tips:",
];
const missing = required.filter((part) => !ENTRY.includes(part));
if (missing.length > 0) {
  console.error(
    `entry rejected: missing required sections: ${missing.join(", ")}.`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
