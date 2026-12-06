import { mkdirSync, writeFileSync } from 'node:fs';

const formulaHeader = 'FORMULA: LOCK ONCE, REUSE EVERY SCENE.';
const characterLock = "CHARACTER: Save this sheet verbatim: 'Milo, small orange tabby, big green eyes, blue knitted scarf, Pixar-style 3D.' Put reference MILO_REF.png + seed 421337 in EVERY prompt; never re-describe Milo from memory.";
const template = "TEMPLATE: [MILO_REF, seed 421337] + '{one action}' + 'same Milo, same scarf, 9:16, 24fps, Pixar-style 3D, soft warm light, slow smooth camera, no morphing.'";
const workflow = "WORKFLOW: 1) Still per scene. 2) Check eyes/scarf vs sheet; redo if off. 3) Image-to-video (Kling), motion 5, locked/slow push-in camera. 4) Last frame of a scene = next scene's first-frame reference.";
const soundLock = "SOUND: Milo = one ElevenLabs voice ID 'MiloWarm' for all lines; soft rain loop -18dB under all scenes; one gentle piano track, same file throughout, fade only at end.";
const scenes = 'SCENES: 1) Milo walks in gentle rain, lantern unlit. 2) Same walk; lantern glows warm gold, rain turns to sparkles. 3) Same Milo under one big umbrella, friends at edges, sharing light.';
const carryRule = 'RULE: only the action line changes.';

const entry = [formulaHeader, characterLock, template, workflow, soundLock, scenes, carryRule].join(' ');
const characterCount = Array.from(entry).length;
if (entry.trim().length === 0 || characterCount > 1000) {
  throw new Error('Entry must contain 1–1000 characters and not be whitespace-only.');
}
if (characterCount !== 996) {
  throw new Error(`Expected exactly 996 characters; received ${characterCount}.`);
}

const outputDirectory = '/output';
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(`${outputDirectory}/entry.txt`, entry, 'utf8');
