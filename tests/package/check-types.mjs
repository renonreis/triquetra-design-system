// Checks that the published types carry the documentation of every component and of its parts:
// TypeScript drops a comment that is not on something exported.
// usage: node check-types.mjs <dist>
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = process.argv[2];
const COMPONENT =
  /(\/\*\*(?:(?!\*\/)[^])*\*\/\n)?export declare const ([A-Z]\w*): (\{\n[^]*?\n\};)?/g;
const problems = [];
let count = 0;

for (const file of globSync('components/*/*.d.ts', { cwd: dist })) {
  const source = readFileSync(join(dist, file), 'utf8');
  for (const [, comment = '', name, parts = ''] of source.matchAll(COMPONENT)) {
    count += 1;
    for (const section of ['When to use', 'When not to use']) {
      if (!comment.includes(`## ${section}\n`)) problems.push(`${name}: no "${section}"`);
    }
    for (const [, before, part] of parts.matchAll(/(.*)\n {4}(\w+)\??: /g)) {
      if (!before.endsWith('*/')) problems.push(`${name}.${part}: no comment`);
    }
  }
}

if (count === 0) problems.push(`no component found in ${dist}`);
if (problems.length > 0) {
  console.error(`✘ The published types miss documentation:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`  ${count} components documented`);
