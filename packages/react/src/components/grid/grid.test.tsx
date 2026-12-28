import { render, screen, within } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { axe } from '../../test/axe.js';
import { Box } from '../box/index.js';
import { Card } from '../card/index.js';
import { Grid, type GridProps } from './grid.js';

describe('Grid', () => {
  it('has one column by default', () => {
    render(<Grid>Text</Grid>);
    const grid = screen.getByText('Text');
    expect(grid.tagName).toBe('DIV');
    expect(grid).toHaveClass('grid grid-cols-1', { exact: true });
  });

  it.each<[GridProps, string]>([
    [{ columns: '3' }, 'grid grid-cols-3'],
    [{ columns: '2fr 1fr' }, 'grid grid-cols-2-1'],
    [{ columns: '5fr 4fr' }, 'grid grid-cols-5-4'],
    [{ columns: '2', align: 'start', gap: '6' }, 'grid grid-cols-2 items-start gap-6'],
  ])('%o gives "%s"', (props, classes) => {
    render(<Grid {...props}>Text</Grid>);
    expect(screen.getByText('Text')).toHaveClass(classes, { exact: true });
  });

  it('keeps one column until the first width that has more', () => {
    render(<Grid columns={{ md: '2', lg: '2fr 1fr' }}>Text</Grid>);
    expect(screen.getByText('Text')).toHaveClass(
      'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2-1',
      { exact: true },
    );
  });

  it('takes the props of Box too', () => {
    render(
      <Grid grow span="full" hideFrom="lg">
        Text
      </Grid>,
    );
    expect(screen.getByText('Text')).toHaveClass(
      'min-w-0 flex-1 lg:hidden col-span-full grid grid-cols-1',
      { exact: true },
    );
  });

  it('stays a list', () => {
    render(
      <Grid as="ul" columns="2">
        <Box as="li">One</Box>
        <Box as="li">Two</Box>
      </Grid>,
    );
    const list = screen.getByRole('list');
    expect(list).toHaveAttribute('role', 'list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(2);
  });

  it.each(['2fr 1fr', '5fr 4fr', '4'] as const)(
    'lets a class of the app replace its own columns, also %s',
    (columns) => {
      render(
        <Grid columns={columns} gap="4" className="grid-cols-3 gap-2">
          Text
        </Grid>,
      );
      expect(screen.getByText('Text')).toHaveClass('grid grid-cols-3 gap-2', { exact: true });
    },
  );

  it('gives its classes to the child with asChild', () => {
    render(
      <Grid asChild columns="2" gap="4">
        <fieldset>
          <legend>Plan</legend>
        </fieldset>
      </Grid>,
    );
    expect(screen.getByRole('group', { name: 'Plan' })).toHaveClass('grid grid-cols-2 gap-4', {
      exact: true,
    });
  });

  it('forwards its ref and spreads props', () => {
    const ref = createRef<HTMLElement>();
    render(<Grid ref={ref} as="section" aria-label="Plans" id="plans" />);
    expect(ref.current).toBe(screen.getByRole('region', { name: 'Plans' }));
    expect(ref.current).toHaveAttribute('id', 'plans');
  });

  it('ignores a value it does not know, from a template with no types', () => {
    const props = { columns: '1fr 2fr', gap: { lg: '7' } } as unknown as GridProps;
    render(<Grid {...props}>Text</Grid>);
    expect(screen.getByText('Text')).toHaveClass('grid grid-cols-1', { exact: true });
  });

  it('takes only the columns of the table', () => {
    // @ts-expect-error a proportion with no design
    const props: GridProps = { columns: '1fr 2fr' };
    expect(props).toBeDefined();
  });

  it.each([
    [
      'cards',
      <Grid key="cards" columns={{ initial: '1', md: '2' }} gap="4">
        <Card.Root>
          <Card.Title>Reports</Card.Title>
        </Card.Root>
        <Card.Root>
          <Card.Title>Members</Card.Title>
        </Card.Root>
      </Grid>,
    ],
    [
      'a list',
      <Grid key="list" as="ul" columns="2">
        <Box as="li">One</Box>
        <Box as="li">Two</Box>
      </Grid>,
    ],
  ])('has no axe violations: %s', async (_state, element) => {
    const { container } = render(element);
    expect(await axe(container)).toHaveNoViolations();
  });
});
