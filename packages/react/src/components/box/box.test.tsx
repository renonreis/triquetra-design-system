import { render, screen, within } from '@testing-library/react';
import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { axe } from '../../test/axe.js';
import { Container } from '../container/index.js';
import { Flex } from '../flex/index.js';
import { Grid } from '../grid/index.js';
import { Box, type BoxProps } from './box.js';

describe('Box', () => {
  it('is a plain div, with no class and no role', () => {
    render(<Box>Text</Box>);
    const box = screen.getByText('Text');
    expect(box.tagName).toBe('DIV');
    expect(box).not.toHaveAttribute('class');
    expect(box).not.toHaveAttribute('role');
  });

  it.each([
    ['main', 'main'],
    ['header', 'banner'],
    ['footer', 'contentinfo'],
    ['nav', 'navigation'],
    ['section', 'region'],
    ['article', 'article'],
    ['aside', 'complementary'],
  ] as const)('is the %s of the page, with its own role', (as, role) => {
    render(
      <Box as={as} aria-label="Part">
        Text
      </Box>,
    );
    const box = screen.getByRole(role, { name: 'Part' });
    expect(box.tagName).toBe(as.toUpperCase());
    expect(box).not.toHaveAttribute('role');
  });

  it.each(['ul', 'ol'] as const)('stays a list as %s', (as) => {
    render(
      <Box as={as}>
        <Box as="li">One</Box>
        <Box as="li">Two</Box>
      </Box>,
    );
    const list = screen.getByRole('list');
    expect(list.tagName).toBe(as.toUpperCase());
    // Safari needs the attribute. The query above finds a list without it too.
    expect(list).toHaveAttribute('role', 'list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(2);
  });

  it('takes another role for a list, and an empty one does not take its own away', () => {
    render(
      <>
        <Box as="ul" role="group" aria-label="Filters" />
        <Box as="ul" role={undefined} aria-label="Projects" />
      </>,
    );
    expect(screen.getByLabelText('Filters')).toHaveAttribute('role', 'group');
    expect(screen.getByLabelText('Projects')).toHaveAttribute('role', 'list');
  });

  it('takes the space left, and lets a long text inside get narrower', () => {
    render(<Box grow>Text</Box>);
    expect(screen.getByText('Text')).toHaveClass('min-w-0 flex-1', { exact: true });
  });

  it('takes more columns of a grid, on every screen or from a width up', () => {
    render(
      <>
        <Box span="full">All</Box>
        <Box span={{ initial: '1', lg: '2' }}>Some</Box>
      </>,
    );
    expect(screen.getByText('All')).toHaveClass('col-span-full', { exact: true });
    expect(screen.getByText('Some')).toHaveClass('col-span-1 lg:col-span-2', { exact: true });
  });

  it('hides below a width, or from it', () => {
    render(
      <>
        <Box hideBelow="md">Wide</Box>
        <Box hideFrom="md">Narrow</Box>
      </>,
    );
    expect(screen.getByText('Wide')).toHaveClass('max-md:hidden', { exact: true });
    expect(screen.getByText('Narrow')).toHaveClass('md:hidden', { exact: true });
  });

  it('lets a class of the app replace its own', () => {
    render(
      <Box grow span="2" hideBelow="md" className="col-span-4 flex-none max-md:block">
        Text
      </Box>,
    );
    expect(screen.getByText('Text')).toHaveClass('min-w-0 flex-none col-span-4 max-md:block', {
      exact: true,
    });
  });

  it('gives its classes to the child with asChild, and leaves the rest of it alone', () => {
    render(
      <Box asChild grow>
        <a href="/docs" id="docs" className="underline">
          Docs
        </a>
      </Box>,
    );
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link).toHaveClass('min-w-0 flex-1 underline', { exact: true });
    expect(link).toHaveAttribute('id', 'docs');
    expect(link).not.toHaveAttribute('role');
  });

  it('forwards its ref and spreads props', () => {
    const ref = createRef<HTMLElement>();
    render(<Box as="section" ref={ref} id="news" aria-label="News" data-kind="x" />);
    expect(ref.current).toBe(screen.getByRole('region', { name: 'News' }));
    expect(ref.current).toHaveAttribute('id', 'news');
    expect(ref.current).toHaveAttribute('data-kind', 'x');
  });

  it('ignores a value it does not know, from a template with no types', () => {
    const props = { span: '7', hideBelow: 'phone' } as unknown as BoxProps;
    render(<Box {...props}>Text</Box>);
    expect(screen.getByText('Text')).not.toHaveAttribute('class');
  });

  // It is what a template with no type checking passes for data that is missing. React would write
  // `<null>`, or stop the page with an empty text.
  it.each([null, '', false])(
    'is a div with %o in as, and so are Flex, Grid and Container',
    (as) => {
      const props = { as } as unknown as BoxProps;
      for (const Part of [Box, Flex, Grid, Container]) {
        const html = renderToStaticMarkup(<Part {...props}>Text</Part>);
        expect(html).toBe(renderToStaticMarkup(<Part>Text</Part>));
        expect(html).toMatch(/^<div[ >]/);
      }
    },
  );

  it('takes only the elements that group content', () => {
    // @ts-expect-error a form goes in asChild
    const props: BoxProps = { as: 'form' };
    expect(props).toBeDefined();
  });

  it.each([
    [
      'a list',
      <Box key="list" as="ul">
        <Box as="li">One</Box>
        <Box as="li">Two</Box>
      </Box>,
    ],
    [
      'the parts of a page',
      <div key="page">
        <Box as="header">Header</Box>
        <Box as="nav" aria-label="Main">
          Links
        </Box>
        <Box as="main">Content</Box>
        <Box as="footer">Footer</Box>
      </div>,
    ],
    [
      'a link with asChild',
      <Box key="link" asChild grow>
        <a href="/docs">Docs</a>
      </Box>,
    ],
  ])('has no axe violations: %s', async (_state, element) => {
    const { container } = render(element);
    expect(await axe(container)).toHaveNoViolations();
  });
});
