import { describe, expect, it } from 'vitest';
import type { ComponentDocs } from './component-docs.js';
import { componentStatus, everyStatus } from './component-status.js';

describe('status of the components', () => {
  it.each(everyStatus())('$name is ready', ({ missing }) => {
    expect(missing).toEqual([]);
  });
});

describe('componentStatus', () => {
  const docs: ComponentDocs = {
    name: 'Chip',
    text: 'A filter.\n\n## When to use\n\n- Always.\n\n## When not to use\n\n- For a status. Use `Badge`.',
    parts: [],
  };
  const tests = `
    it('works', () => {});
    describe('in a list', () => {
      it.each([1, 2])('works with %s', () => {});
    });
    it.skip('works later', () => {});
    it.todo('works one day');
    it.each(['open', 'closed'])('has no axe violations (%s)', async () => {
      expect(await axe(container)).toHaveNoViolations();
    });`;
  const stories = `
    const meta = {
      title: 'Components/Chip',
      tags: ['autodocs', 'visual'],
      args: { tags: ['!visual'] },
    } satisfies Meta<typeof Chip>;
    export default meta;
    const example = () => <Chip />;
    export const Default: Story = {};
    export const Keyboard: Story = { tags: ['!visual'], render: example };`;
  const why = '`Chip`, in a list of filters.\n\n1. No.\n2. No.\n3. No.\n4. The product, in search.';
  const status = (changed: object) =>
    componentStatus(docs, ['Chip', 'Badge'], { tests, stories, reasons: [why], ...changed });

  it('counts tests, stories and images', () => {
    expect(status({})).toEqual({
      name: 'Chip',
      behavior: 2,
      axe: 1,
      stories: 2,
      images: 1,
      missing: [],
    });
  });

  it.each([
    ['no tests', { tests: '' }, ['behavior tests', 'axe tests']],
    ['no test with axe', { tests: "it('works', () => {});" }, ['axe tests']],
    ['only tests with axe', { tests: "it('is fine', () => axe(ui));" }, ['behavior tests']],
    ['no stories', { stories: '' }, ['stories', 'images']],
    ['no image', { stories: stories.replace("'autodocs', 'visual'", "'autodocs'") }, ['images']],
    [
      'a story with other axe rules',
      { stories: `${stories}\nexport const Odd = { parameters: { a11y: { test: 'off' } } };` },
      ['the default axe rules in every story'],
    ],
    [
      'a story that axe never sees',
      { stories: `${stories}\nexport const Odd = { tags: ['!test'] };` },
      ['the default axe rules in every story'],
    ],
    ['no spec', { reasons: [] }, ['why it is a component']],
    [
      'the spec of another one, which cites it',
      { reasons: [why.replace('Chip', 'Tag').replace('1. No.', '1. No, `Chip` is a filter.')] },
      ['why it is a component'],
    ],
    [
      'a question with no answer',
      { reasons: [why.replace(/4\..*/, '4.')] },
      ['why it is a component'],
    ],
  ])('is not ready with %s', (_case, changed, missing) => {
    expect(status(changed).missing).toEqual(missing);
  });

  it('is not ready without the text that says when to use it', () => {
    expect(
      componentStatus({ ...docs, text: '' }, ['Badge'], { tests, stories, reasons: [why] }).missing,
    ).toEqual(['when to use it']);
  });
});
