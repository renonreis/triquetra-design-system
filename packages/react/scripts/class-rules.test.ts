import { globSync, readFileSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { classProblem, usedClasses } from './class-rules.js';

const src = join(import.meta.dirname, '../src');
const files = globSync('**/*.{ts,tsx}', { cwd: src })
  .filter((file) => !/\.(test|stories)\.tsx?$|^test\//.test(file))
  .map((file) => join(src, file));

describe('classes of the components', () => {
  const variantFiles = files.filter((file) => file.endsWith('.variants.ts'));

  it('finds classes in every *.variants.ts', () => {
    expect(variantFiles.length).toBeGreaterThan(0);
    for (const file of variantFiles) {
      expect(usedClasses(file, readFileSync(file, 'utf8')), relative(src, file)).not.toEqual([]);
    }
  });

  // Tailwind compiles them one at a time, each time with all the ones before. Alone it takes a second or
  // two, and on a busy machine it may pass the 5 seconds a test has.
  it('use only utilities of semantic tokens that exist', { timeout: 30_000 }, () => {
    const problems = files.flatMap((file) =>
      usedClasses(file, readFileSync(file, 'utf8')).flatMap(({ name, line }) => {
        const problem = classProblem(name, basename(dirname(file)));
        return problem ? [`src/${relative(src, file)}:${String(line)} ${problem}`] : [];
      }),
    );
    expect(problems, problems.join('\n')).toEqual([]);
  });
});

describe('classProblem', () => {
  it.each([
    ['bg-bg-surfce'],
    ['hover:bg-bg-surfce'],
    ['enabld:hover:bg-bg-subtle'],
    ['p-7'],
    ['rounded-md'],
  ])('rejects %s, which generates no CSS', (name) => {
    expect(classProblem(name)).toMatch(/generates no CSS/);
  });

  it.each([
    ['p-[13px]'],
    ['bg-[#fff]'],
    ['data-[state=open]:p-[13px]'],
    ['bg-(--tq-brand-color-primary-600)'],
    ['bg-bg-surface/[0.5]'],
    ['[color:red]'],
    ['min-[600px]:p-4'],
  ])('rejects %s, an arbitrary value', (name) => {
    expect(classProblem(name)).toMatch(/is an arbitrary value/);
  });

  it.each([
    ['duration-150'],
    ['hover:duration-75'],
    ['delay-100'],
    ['z-50'],
    ['-z-10'],
    ['!z-50'],
    ['focus-visible:outline-2'],
  ])('rejects %s, a number no token controls', (name) => {
    expect(classProblem(name)).toMatch(/is a number no token controls/);
  });

  it.each([
    ['rounded-button'],
    ['!rounded-button'],
    ['first:rounded-t-button!'],
    ['h-button-lg'],
    ['first:h-button-sm!'],
  ])('accepts %s only in Button', (name) => {
    expect(classProblem(name, 'button')).toBeUndefined();
    expect(classProblem(name, 'card')).toMatch(/is the shape of "button" only/);
    expect(classProblem(name)).toMatch(/is the shape of "button" only/);
  });

  // None has a token yet, so they fail for that and not as the shape of Button.
  it.each([['rounded-button-group'], ['h-button-group'], ['cursor-button']])(
    'does not take %s for its shape',
    (name) => {
      expect(classProblem(name, 'button-group')).toMatch(/generates no CSS/);
    },
  );

  it.each([['bg-blue-500'], ['text-grey-900'], ['hover:border-slate-200/50']])(
    'rejects %s, a palette color',
    (name) => {
      expect(classProblem(name)).toMatch(/is a palette color/);
    },
  );

  it.each([
    ['bg-bg-surface'],
    ['min-w-0!'],
    ['-mb-px'],
    ['group/control'],
    ['peer'],
    ['data-[state=open]:rotate-180'],
    ['[&>svg]:size-4'],
    ['not-data-placeholder-shown:group-has-data-[part=clear-trigger]/control:pe-12'],
    ['bg-transparent'],
    ['duration-fast'],
    ['z-overlay'],
    ['focus-visible:focus-ring'],
    ['outline'],
    ['outline-offset-2'],
    ['-outline-offset-2'],
  ])('accepts %s', (name) => {
    expect(classProblem(name)).toBeUndefined();
  });

  it('answers the same when it sees a class again', () => {
    expect(classProblem('mt-6')).toBeUndefined();
    expect(classProblem('mt-6')).toBeUndefined();
  });
});

describe('usedClasses', () => {
  it('reads the classes of tv() and skips the variant names', () => {
    const source = `
      import { tv } from 'tailwind-variants';
      const shared = ['font-body'];
      export const x = tv({
        slots: { root: ['p-1 p-2', 'p-3'] },
        variants: { tone: { 'a-b': { root: 'p-4' } } },
        compoundVariants: [{ tone: 'a-b', class: { root: 'p-5' } }],
        defaultVariants: { tone: 'a-b' },
      });`;
    expect(usedClasses('x.variants.ts', source)).toEqual([
      { name: 'font-body', line: 3 },
      { name: 'p-1', line: 5 },
      { name: 'p-2', line: 5 },
      { name: 'p-3', line: 5 },
      { name: 'p-4', line: 6 },
      { name: 'p-5', line: 7 },
    ]);
  });

  it('reads className in the other files, also inside an expression', () => {
    const source = `const a = 'text';
      const b = <p className="p-1" id="x" />;
      const c = <p className={on ? 'p-2' : \`p-3 \${a} p-4\`} />;
      const d = <p className={useStyles('Header').header({ className })} />;`;
    expect(usedClasses('x.tsx', source).map(({ name }) => name)).toEqual([
      'p-1',
      'p-2',
      'p-3',
      'p-4',
    ]);
  });
});
