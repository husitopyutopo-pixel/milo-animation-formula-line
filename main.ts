// Milo Animation Formula entry.
// Gate: /output/entry.txt must be UTF-8 text, 1 to 1000 characters, not only whitespace.
// Determinism: no network, no clock, no randomness; the same fixed text is written on every run.
// Character lock, sound lock, workflow, and visual lock are all carried inside the single formula text below.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `MILO FORMULA. TEMPLATE: [LOCK] Milo, orange tabby kitten, stocky, round head, amber eyes, white chest patch, short tail, head-body 3:4, flat cel shading + [SCENE] + [CAMERA] + [LIGHT] + [SOUND]. Paste LOCK verbatim every scene; never paraphrase. SCENES: 1) Rainy street: Milo under an awning, puddles mirror neon. 2) Alley: he finds the Rain Lantern; its hum begins. 3) Storm walk home, lantern held high. 4) Lantern glow fills his room; rain softens. SOUND LOCK: rain -18 dB throughout; lantern hum 220 Hz at -24 dB from scene 2; piano, A minor, 72 BPM; no dialogue except a whisper in scene 4. WORKFLOW: (1) character sheet, Midjourney --cref --cw 100; (2) keyframes, Kling 2.1, 5 s, 24 fps, seed 42; (3) motion, Runway Gen-4, motion 5, camera locked; (4) Topaz 4K upscale, denoise 30; (5) DaVinci mix, -14 LUFS. VISUAL LOCK: teal-orange palette, amber rim light, backlit rain, eye-level 35 mm, dolly-in only; reject any frame where LOCK, rain, or palette drifts and regenerate on seed 42.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
