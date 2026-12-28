import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, type ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../test/axe.js';
import { Alert } from '../alert/index.js';
import { Flex } from '../flex/index.js';
import { Heading } from '../heading/index.js';
import { Text } from '../text/index.js';
import { Link, type LinkProps } from './link.js';

/** What the server sends for a link. */
const htmlOf = (props: object) =>
  renderToStaticMarkup(<Link {...(props as LinkProps)}>Guide</Link>);

// It is what a template with no type checking passes for data that is missing, or with a typo.
const NOTHING = [undefined, null, '', false];

describe('Link', () => {
  it('is a link that goes to its href', () => {
    render(<Link href="/guide">Guide</Link>);
    const link = screen.getByRole('link', { name: 'Guide' });
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/guide');
  });

  it.each<[Partial<LinkProps>, string[], string[]]>([
    [{}, ['text-fg-link', 'underline'], ['text-fg-muted', 'no-underline', 'inline-block']],
    [{ tone: 'default' }, ['text-fg-link', 'underline'], ['text-fg-muted']],
    [
      { tone: 'muted' },
      ['text-fg-muted', 'underline', 'transition-colors', 'duration-fast'],
      ['text-fg-link'],
    ],
    [{ underline: 'always' }, ['text-fg-link', 'underline'], ['no-underline', 'inline-block']],
    [{ underline: 'hover' }, ['text-fg-link', 'no-underline', 'inline-block'], ['underline']],
    [
      { tone: 'muted', underline: 'hover' },
      ['text-fg-muted', 'no-underline', 'inline-block'],
      ['text-fg-link', 'underline'],
    ],
  ])('with %o it has the color and the line of its props', (props, has, hasNot) => {
    render(
      <Link href="/guide" {...props}>
        Guide
      </Link>,
    );
    const link = screen.getByRole('link');
    expect(link).toHaveClass(...has);
    for (const name of hasNot) expect(link).not.toHaveClass(name);
  });

  it.each(
    ['tone', 'underline'].flatMap((prop) =>
      [...NOTHING, 'huge'].map((value) => ({ [prop]: value })),
    ),
  )('takes %o as nothing', (props) => {
    expect(htmlOf({ href: '/guide', ...props })).toBe(htmlOf({ href: '/guide' }));
  });

  it.each(NOTHING)('is only text when its href is %o', async (href) => {
    // With the look of a link, people would try to open it, and the keyboard would not stop at it.
    expect(htmlOf({ href, tone: 'muted', underline: 'hover' })).toBe('<a>Guide</a>');
    expect(htmlOf({ href, asChild: false, className: 'font-bold' })).toBe(
      '<a class="font-bold">Guide</a>',
    );
    render(<Link {...({ href } as LinkProps)}>Guide</Link>);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    await userEvent.tab();
    expect(document.body).toHaveFocus();
  });

  it('gives its look to the child with asChild, and leaves the rest of it alone', () => {
    render(
      <Link asChild tone="muted">
        <a href="/guide" id="guide" className="font-bold">
          Guide
        </a>
      </Link>,
    );
    const link = screen.getByRole('link', { name: 'Guide' });
    expect(link).toHaveClass('text-fg-muted', 'underline', 'font-bold');
    expect(link).toHaveAttribute('href', '/guide');
    expect(link).toHaveAttribute('id', 'guide');
    expect(screen.getAllByText('Guide')).toHaveLength(1);
  });

  it('gives its href to a child that has none', () => {
    const RouterLink = ({ children, ...props }: ComponentProps<'a'>) => (
      <a {...props}>{children}</a>
    );
    render(
      <Link asChild href="/guide">
        <RouterLink>Guide</RouterLink>
      </Link>,
    );
    expect(screen.getByRole('link', { name: 'Guide' })).toHaveAttribute('href', '/guide');
  });

  it('lets a class of the app replace its own', () => {
    render(
      <Link
        href="/guide"
        className="size-full min-h-8 max-w-md content-start text-fg-default no-underline decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-offset-2"
      >
        Guide
      </Link>,
    );
    expect(screen.getByRole('link')).toHaveClass(
      'focus-visible:focus-ring size-full min-h-8 max-w-md content-start text-fg-default no-underline decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-offset-2',
      { exact: true },
    );
  });

  it('takes the size, the weight and the cut of a Text around it', () => {
    render(
      <Text asChild size="sm" weight="medium" truncate>
        <Link href="/guide" underline="hover">
          Guide
        </Link>
      </Text>,
    );
    const link = screen.getByRole('link');
    expect(link).toHaveClass('text-sm', 'font-medium', 'truncate', 'block', 'text-fg-link');
    expect(link).not.toHaveClass('inline-block');
  });

  it('forwards its ref and spreads props', async () => {
    const ref = createRef<HTMLAnchorElement>();
    const onClick = vi.fn((event: React.MouseEvent) => {
      event.preventDefault();
    });
    render(
      <Link ref={ref} href="/guide" target="_blank" aria-current="page" onClick={onClick}>
        Guide
      </Link>,
    );
    const link = screen.getByRole('link', { current: 'page' });
    expect(ref.current).toBe(link);
    expect(link).toHaveAttribute('target', '_blank');
    await userEvent.click(link);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('writes no style in the HTML of the server', () => {
    for (const props of [{}, { tone: 'muted' }, { underline: 'hover' }]) {
      expect(htmlOf({ href: '/guide', ...props })).toMatch(/^<a href="\/guide" class="[^"]+">/);
    }
  });

  it('asks for an href, except with asChild, and takes only the values of the table', () => {
    // @ts-expect-error a link goes somewhere
    const none: LinkProps = { children: 'Guide' };
    // @ts-expect-error data that may be missing has to be checked first
    const missing: LinkProps = { href: null };
    // @ts-expect-error only a child can have the href
    const alone: LinkProps = { asChild: false };
    // @ts-expect-error the size comes from the text around it
    const size: LinkProps = { href: '/guide', size: 'sm' };
    // @ts-expect-error a color with a meaning belongs to a component, such as Alert
    const tone: LinkProps = { href: '/guide', tone: 'negative' };
    // @ts-expect-error with no line at all, nothing tells that it is a link
    const underline: LinkProps = { href: '/guide', underline: 'none' };
    const child: LinkProps = { asChild: true };
    expect([none, missing, alone, size, tone, underline, child]).toHaveLength(7);
  });

  it.each([
    [
      'in a sentence, in both tones',
      <Text key="sentence" as="p">
        Read <Link href="/guide">the guide</Link>, or{' '}
        <Link href="/changes" tone="muted">
          what changed
        </Link>
        .
      </Text>,
    ],
    [
      'on their own, in a list',
      <Flex key="list" as="ul" gap="4">
        <li>
          <Link href="/privacy" tone="muted" underline="hover">
            Privacy
          </Link>
        </li>
        <Flex as="li">
          <Link href="/terms">Terms</Link>
        </Flex>
      </Flex>,
    ],
    [
      'in a title and in an Alert',
      <div key="inside">
        <Heading as="h2">
          <Link href="/project">Project</Link>
        </Heading>
        <Alert.Root>
          <Alert.Content>
            <Alert.Title>Your trial ends soon</Alert.Title>
            <Alert.Description>
              See <Link href="/plans">the plans</Link>.
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      </div>,
    ],
    [
      'with asChild',
      <Link key="child" asChild>
        <a href="/guide">Guide</a>
      </Link>,
    ],
    [
      'with no href',
      <Text key="none" as="p">
        Read <Link {...({} as LinkProps)}>the guide</Link> first.
      </Text>,
    ],
  ])('has no axe violations: %s', async (_state, element) => {
    const { container } = render(element);
    expect(await axe(container)).toHaveNoViolations();
  });
});
