import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { axe } from '../../test/axe.js';
import { Button } from '../button/index.js';
import { Heading } from '../heading/index.js';
import { Text, type TextProps } from './text.js';

describe('Text', () => {
  it('is a plain span, and keeps the look of what is around it', () => {
    render(<Text>Hello</Text>);
    const text = screen.getByText('Hello');
    expect(text.tagName).toBe('SPAN');
    expect(text).not.toHaveAttribute('class');
  });

  it.each([
    ['p', 'paragraph'],
    ['strong', 'strong'],
    ['div', 'generic'],
  ] as const)('is a %s, with no class of its own', (as, role) => {
    render(<Text as={as}>Hello</Text>);
    const text = screen.getByText('Hello');
    expect(text.tagName).toBe(as.toUpperCase());
    expect(screen.getAllByRole(role)).toContain(text);
    expect(text).not.toHaveAttribute('class');
  });

  it.each<[TextProps, string]>([
    [{ size: 'sm' }, 'leading-normal text-sm'],
    [{ size: '4xl' }, 'leading-normal text-4xl'],
    [{ weight: 'regular' }, 'font-regular'],
    [{ weight: 'medium' }, 'font-medium'],
    [{ weight: 'bold' }, 'font-bold'],
    [{ tone: 'default' }, 'text-fg-default'],
    [{ tone: 'muted' }, 'text-fg-muted'],
    [{ truncate: true }, 'block truncate'],
    [
      { size: 'xs', weight: 'bold', tone: 'muted', truncate: true },
      'font-bold text-fg-muted block truncate leading-normal text-xs',
    ],
  ])('%o gives "%s"', (props, classes) => {
    render(<Text {...props}>Hello</Text>);
    expect(screen.getByText('Hello')).toHaveClass(classes, { exact: true });
  });

  it('changes its size from a width up, and has its own line from the first one', () => {
    render(
      <>
        <Text size={{ initial: 'sm', md: 'md', xl: 'lg' }}>Every screen</Text>
        <Text size={{ lg: 'sm' }}>Wide screens</Text>
      </>,
    );
    expect(screen.getByText('Every screen')).toHaveClass(
      'leading-normal text-sm md:text-md xl:text-lg',
      { exact: true },
    );
    // Below `lg` it has the size of what is around it, so it keeps that line too.
    expect(screen.getByText('Wide screens')).toHaveClass('lg:leading-normal lg:text-sm', {
      exact: true,
    });
  });

  it('lets a class of the app replace its own', () => {
    render(
      <Text
        size="sm"
        weight="bold"
        tone="muted"
        truncate
        className="inline text-lg leading-tight font-medium text-fg-link"
      >
        Hello
      </Text>,
    );
    expect(screen.getByText('Hello')).toHaveClass(
      'truncate inline text-lg leading-tight font-medium text-fg-link',
      { exact: true },
    );
  });

  it('gives its classes to the child with asChild, and leaves the rest of it alone', () => {
    render(
      <Text asChild size="sm" tone="muted">
        <time dateTime="2026-12-28" id="date" className="underline">
          Yesterday
        </time>
      </Text>,
    );
    const time = screen.getByText('Yesterday');
    expect(time.tagName).toBe('TIME');
    expect(time).toHaveClass('text-fg-muted leading-normal text-sm underline', { exact: true });
    expect(time).toHaveAttribute('id', 'date');
  });

  it('forwards its ref and spreads props', () => {
    const ref = createRef<HTMLElement>();
    render(
      <Text ref={ref} as="p" role="status" id="saved">
        Saved
      </Text>,
    );
    expect(ref.current).toBe(screen.getByRole('status'));
    expect(ref.current).toHaveAttribute('id', 'saved');
  });

  // It is what a template with no type checking passes for data that is missing, or with a typo.
  it.each([
    { as: null },
    { size: null },
    { size: 'huge' },
    { size: {} },
    { size: { initial: null, lg: 'huge' } },
    { weight: null },
    { weight: 'semibold' },
    { tone: null },
    { tone: 'subtle' },
    { truncate: null },
  ])('takes %o as nothing', (props) => {
    const html = (given: unknown) =>
      renderToStaticMarkup(<Text {...(given as TextProps)}>Hello</Text>);
    expect(html(props)).toBe('<span>Hello</span>');
  });

  it('takes only the elements of a text, and the values of the theme', () => {
    // @ts-expect-error a title is a Heading
    const as: TextProps = { as: 'h2' };
    // @ts-expect-error there is no font.size.5xl
    const size: TextProps = { size: { lg: '5xl' } };
    // @ts-expect-error semibold is the weight of a title
    const weight: TextProps = { weight: 'semibold' };
    // @ts-expect-error a color with a meaning belongs to a component, such as Alert
    const tone: TextProps = { tone: 'negative' };
    expect([as, size, weight, tone]).toHaveLength(4);
  });

  it.each([
    [
      'a paragraph with parts',
      <Text key="paragraph" as="p" size="md">
        The report is <Text as="strong">ready</Text>. <Text tone="muted">It took 2 minutes.</Text>
      </Text>,
    ],
    [
      'inside a title and a button',
      <div key="inside">
        <Heading as="h2">
          Projects <Text tone="muted">12</Text>
        </Heading>
        <Button>
          <Text truncate>Open the project</Text>
        </Button>
      </div>,
    ],
    [
      'a link with asChild',
      <Text key="link" asChild size="sm">
        <a href="/docs">Docs</a>
      </Text>,
    ],
  ])('has no axe violations: %s', async (_state, element) => {
    const { container } = render(element);
    expect(await axe(container)).toHaveNoViolations();
  });
});
