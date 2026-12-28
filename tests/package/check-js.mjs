// Checks that a built app has only the code of the components it uses.
// usage, from the folder of the app: node check-js.mjs <dist of the package> <vite | next>
import { globSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const APPS = {
  vite: {
    js: 'dist/assets/*.js',
    used: ['button', 'card', 'dialog', 'field', 'heading', 'input', 'text'],
  },
  next: { js: '.next/static/chunks/**/*.js', used: ['button', 'card', 'field'] },
};

const [, , dist, app] = process.argv;
const { js, used } = APPS[app];

const read = (patterns, cwd) =>
  globSync(patterns, { cwd })
    .map((file) => readFileSync(join(cwd, file), 'utf8'))
    .join('\n');
// The types have a folder for each component. The JavaScript is all in `dist`.
const names = globSync('components/*/', { cwd: dist }).map((path) => basename(path));
const code = Object.fromEntries(
  names.map((name) => [name, read([`${name}.js`, `${name}.variants.js`], dist)]),
);

/** What the components the app uses bring with them, such as the `Button` of a `Toast`. */
const expected = new Set(used);
for (const name of expected) {
  for (const [, other] of code[name].matchAll(/from "\.\/([\w-]+)/g)) {
    if (names.includes(other)) expected.add(other);
  }
}

/** The longest text that only this component has, such as its classes: minified, it stays whole. */
const textOf = (name) =>
  [...code[name].matchAll(/"([^"\\\n]{12,})"/g)]
    .map(([, text]) => text)
    .filter((text) => !text.endsWith('.js'))
    .filter((text) => names.every((other) => other === name || !code[other].includes(text)))
    .sort((a, b) => b.length - a.length)[0];

const marks = Object.fromEntries(names.map((name) => [name, textOf(name)]));
const built = read(js, '.');
const found = names.filter((name) => marks[name] && built.includes(marks[name]));
const problems = [
  ...names.filter((name) => !marks[name]).map((name) => `${name}: no file with a text of its own`),
  ...found
    .filter((name) => !expected.has(name))
    .map((name) => `${name}: not used, but it is there`),
  ...used.filter((name) => !found.includes(name)).map((name) => `${name}: used, but not found`),
];
if (names.length === 0) problems.push(`no component found in ${dist}`);
if (problems.length > 0) {
  console.error(`✘ The JavaScript of the ${app} app:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`  ${found.length} of ${names.length} components in the app: ${found.join(', ')}`);
