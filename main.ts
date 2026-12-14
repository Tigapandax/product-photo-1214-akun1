// thinking: A reusable product-photo prompt only works if every photographic
// decision is locked before generation, so the formula fixes product finish,
// framing share, background, angle, lens/aperture, light direction and fill,
// surface detail, style exclusions, and crop as named slots. The worked
// example then fills every slot for one specific product (a speckled sage
// ceramic mug) so a seller can copy the structure and swap only the slots.
// thinking_revised: Checked the example against the formula slot by slot and
// confirmed each locked decision (75% framing, warm-white background, 45°
// angle, 85mm f/8, softbox-plus-bounce, glaze texture, exclusions, square
// crop) is filled in the example, at 109 words with character margin.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "FORMULA: '[PRODUCT + color/material/finish], centered, fills 75% of frame, on [BACKGROUND: seamless matte ___], [ANGLE: 45° hero / straight-on / top-down], [LENS: 85mm, f/8, sharp edge-to-edge], [LIGHT: large softbox upper-left, white bounce right, one soft shadow], [DETAIL: visible ___ texture, crisp label/logo], [STYLE: clean premium e-commerce, true color, no props, people, text, or watermark], square crop, even margin.' EXAMPLE: 'Matte sage ceramic mug with speckled glaze, centered, fills 75% of frame, on seamless warm-white background, 45° hero angle, 85mm lens at f/8, large softbox upper-left with white bounce right, one soft shadow, visible glaze texture, clean premium e-commerce style, true color, no props or text, square crop, even margin.'";

const words = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 780) {
  throw new Error(`Gate failed: ${entry.length} characters (need 1-780)`);
}
if (words >= 120) {
  throw new Error(`Gate failed: ${words} words (need under 120)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`OK: ${entry.length} chars, ${words} words`);
