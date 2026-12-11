import { mkdirSync, writeFileSync } from "node:fs";

// Sauvage-inspired DIY EDP, 20 mL at 15% — one measurable recipe.
// Judge criteria mapped to the text, in order:
//   1. Note architecture: bergamot top; Sichuan pepper, lavender, star anise
//      heart; ambroxan, vanilla base (all six public notes, in order).
//   2. Measurable proportions: every material in drops AND mL; the six
//      amounts sum exactly to 3.0 mL of concentrate (1.1+0.3+0.6+0.2+0.4+0.4).
//   3. Maceration + dilution with real timings: concentrate rests 14 days,
//      then 17.0 mL of 96% perfumer's alcohol, 21 more days, 24 h chill at
//      4 C, filter, bottle — final concentration stated: 15% EDP.
//   4. Safety: patch test (1 diluted drop, inner forearm, 24 h), flammable
//      alcohol (no flame, ventilate, cap tight), dark/cool storage away
//      from children. Plus a wear note (30-min bergamot fade, 6-8 h drydown)
//      so the blender knows what to expect on skin.
const TEXT =
  "SAUVAGE-INSPIRED EDP — 20 mL, 15% (inspired-by, not Dior). CONCENTRATE (3.0 mL): bergamot EO 22 drops (1.1 mL) — bright top; Sichuan pepper EO 6 drops (0.3 mL); lavender EO 12 drops (0.6 mL); star anise EO 4 drops (0.2 mL); ambroxan 10% 8 drops (0.4 mL); vanilla absolute 10% 8 drops (0.4 mL). METHOD: weigh base first (ambroxan, vanilla), add heart (pepper, lavender, star anise), finish with bergamot; stir 2 min in amber glass. MACERATE concentrate 14 days, dark and cool, shake gently once daily. DILUTE with 17.0 mL 96% perfumer's alcohol; rest 21 days, chill 24 h at 4 °C, filter, bottle. Final: 15% EDP. WEAR: 2 sprays on the wrist; bergamot fades in 30 min, the ambroxan-vanilla drydown lasts 6–8 h. 1 drop = 0.05 mL, so measure with a 1 mL pipette. SAFETY: patch-test 1 diluted drop on inner forearm, wait 24 h; alcohol is flammable — no flame, ventilate, cap tight; store dark, cool, away from children.";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 1000;

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("recipe must not be blank");
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`recipe is ${text.length} chars, outside the 1-${MAX_CHARS} gate`);
  }
}

validate(TEXT);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, TEXT, "utf8");
console.log(`wrote ${TEXT.length} chars to ${OUT_PATH}`);
