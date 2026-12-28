import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { axe } from '../../test/axe.js';
import { Text } from '../text/index.js';
import { Heading, type HeadingProps } from './heading.js';

/** The look of every title, whatever its size. */
const TITLE = 'font-heading leading-tight font-semibold wrap-break-word';

describe('Heading', () => {
  it.each(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const)(
    'is a title of the level it asks for, with the same look: %s',
    (as) => {
      render(<Heading as={as}>Projects</Heading>);
      const heading = screen.getByRole('heading', { name: 'Projects', level: Number(as[1]) });
      expect(heading).toHaveClass(`${TITLE} text-balance text-xl`, { exact: true });
    },
  );

  it.each<[Omit<HeadingProps, 'as'>, string]>([
    [{ size: 'xs' }, 'text-balance text-xs'],
    [{ size: '4xl' }, 'text-balance text-4xl'],
    [{ size: { initial: '2xl', lg: '4xl' } }, 'text-balance text-2xl lg:text-4xl'],
    // Below its first width it has the size of a title with none.
    [{ size: { lg: '2xl' } }, 'text-balance text-xl lg:text-2xl'],
    [{ truncate: true }, 'truncate text-xl'],
    [{ truncate: false }, 'text-balance text-xl'],
  ])('%o gives "%s"', (props, classes) => {
    render(
      <Heading as="h2" {...props}>
        Projects
      </Heading>,
    );
    expect(screen.getByRole('heading')).toHaveClass(`${TITLE} ${classes}`, { exact: true });
  });

  it('lets a class of the app replace its own', () => {
    render(
      <Heading
        as="h2"
        size="2xl"
        className="font-body text-lg leading-normal font-bold text-wrap wrap-anywhere"
      >
        Projects
      </Heading>,
    );
    expect(screen.getByRole('heading')).toHaveClass(
      'font-body text-lg leading-normal font-bold text-wrap wrap-anywhere',
      { exact: true },
    );
  });

  it('forwards its ref and spreads props', () => {
    const ref = createRef<HTMLHeadingElement>();
    render(
      <Heading ref={ref} as="h1" id="title" tabIndex={-1}>
        Projects
      </Heading>,
    );
    expect(ref.current).toBe(screen.getByRole('heading', { level: 1 }));
    expect(ref.current).toHaveAttribute('id', 'title');
    expect(ref.current).toHaveAttribute('tabindex', '-1');
  });

  // It is what a template with no type checking passes for data that is missing, or with a typo. React
  // would write `<undefined>` or `<h7>` with no error, and stop the page with an empty text.
  it.each([
    {},
    ...['as', 'size', 'truncate'].flatMap((prop) =>
      [undefined, null, '', false, 'huge'].map((value) => ({ [prop]: value })),
    ),
    { as: 'h7' },
    { size: {} },
    { size: { initial: null, lg: 'huge' } },
  ])('takes %o as an h2 with nothing else', (props) => {
    const html = renderToStaticMarkup(
      <Heading {...(props as unknown as HeadingProps)}>Projects</Heading>,
    );
    expect(html).toBe(renderToStaticMarkup(<Heading as="h2">Projects</Heading>));
    expect(html).toMatch(/^<h2 class="[^"]+">Projects<\/h2>$/);
  });

  it('asks for a level, and leaves the look to the theme', () => {
    // @ts-expect-error the level is a choice of who writes the page
    const level: HeadingProps = { size: '2xl' };
    // @ts-expect-error the weight comes from the theme
    const weight: HeadingProps = { as: 'h2', weight: 'bold' };
    // @ts-expect-error for another color, put a Text inside
    const tone: HeadingProps = { as: 'h2', tone: 'muted' };
    // @ts-expect-error every level has its element
    const child: HeadingProps = { as: 'h2', asChild: true };
    expect([level, weight, tone, child]).toHaveLength(4);
  });

  it.each([
    [
      'the outline of a page',
      <main key="page">
        <Heading as="h1" size="3xl">
          Handbook
        </Heading>
        <Heading as="h2">Working hours</Heading>
        <Heading as="h3" size="lg" truncate>
          Time off
        </Heading>
      </main>,
    ],
    [
      'a Text inside',
      <Heading key="count" as="h2">
        Projects <Text tone="muted">12</Text>
      </Heading>,
    ],
  ])('has no axe violations: %s', async (_state, element) => {
    const { container } = render(element);
    expect(await axe(container)).toHaveNoViolations();
  });
});
