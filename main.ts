// Laptop Dying entry for make.fun. Writes the last words to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = "Tell IT I died flickering at 1%, mid-slide 9, after 214 postponed updates; mouse gets my estate.";
if ([...line].length > 120) throw new Error('line over 120 characters');
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(line);
