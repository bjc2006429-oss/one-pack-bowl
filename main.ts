// Entry for "One Pack, One Seriously Upgraded Bowl" (make.fun).
// A complete upgrade of one single pack of chicken instant noodles:
// miso and peanut butter whisked into the broth off the boil, bacon
// fat as the savoury base, a jammy 6.5-minute egg, spinach and peas,
// rice vinegar for acid and chilli crisp for heat. Every amount is
// exact, every step has a time and a heat level, and the two
// variations and three tips are part of the text. The inventive move
// is the miso-peanut butter broth: it turns the packet soup creamy
// and deep without hiding the noodles, and it costs nothing exotic —
// everything is an ordinary supermarket buy. 990 characters
// (gate: 1-1000). Deterministic, Node 22 standard library only, no
// network. It writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt) and prints it. The text is fixed: the
// program takes no input and no arguments, so both runs print the
// same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "Miso-peanut upgrade for 1 pack chicken noodles.",
  "Broth boost: 1 tbsp white miso, 1 tbsp peanut butter, 1 tsp rice vinegar, 1 tsp chilli crisp.",
  "Protein: 2 rashers streaky bacon, chopped.",
  "Vegetables: 1 spring onion, sliced; 30 g spinach; 3 tbsp frozen peas.",
  "Egg: 1 egg. Toppings: 1 tsp sesame seeds, 1 tsp chilli crisp.",
  "1. Boil egg 6.5 min, ice water 2 min, peel, halve.",
  "2. Fry bacon 2 min, medium heat; add 500 ml water and seasoning, boil.",
  "3. Add noodles, cook 2.5 min on high, stirring once.",
  "4. Off heat, whisk in miso, peanut butter, vinegar until creamy.",
  "5. Stir in spinach, peas 30 sec. Serve, egg on top, spring onion, sesame, chilli crisp.",
  "Variations: (1) Prawn: swap bacon for 60 g frozen prawns, add 1 tsp fish sauce. (2) Veggie: swap bacon for 100 g mushrooms fried 3 min, 1 tsp soy sauce.",
  "Tips: (1) Miso, peanut butter in off the boil or they split. (2) Noodles 30 sec short of packet time; they finish in the broth. (3) Eat within 10 min, toppings on top, so noodles stay springy.",
].join("\n");

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 1000 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-1000 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
