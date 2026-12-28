import { render, screen, within } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { axe } from '../../test/axe.js';
import { Button } from '../button/index.js';
import { Box } from '../box/index.js';
import { Flex, type FlexProps } from './flex.js';

describe('Flex', () => {
  it('is a row by default, with nothing else set', () => {
    render(<Flex>Text</Flex>);
    const flex = screen.getByText('Text');
    expect(flex.tagName).toBe('DIV');
    expect(flex).toHaveClass('flex', { exact: true });
  });

  it.each<[FlexProps, string]>([
    [{ direction: 'column' }, 'flex flex-col'],
    [{ align: 'center' }, 'flex items-center'],
    [{ justify: 'between' }, 'flex justify-between'],
    [{ wrap: 'wrap' }, 'flex flex-wrap'],
    [{ gap: '4' }, 'flex gap-4'],
    [{ gap: '0' }, 'flex gap-0'],
  ])('%o gives "%s"', (props, classes) => {
    render(<Flex {...props}>Text</Flex>);
    expect(screen.getByText('Text')).toHaveClass(classes, { exact: true });
  });

  it('changes a value from a width up, and leaves the others alone', () => {
    render(
      <Flex
        direction={{ initial: 'column', md: 'row' }}
        gap={{ initial: '1', sm: '2', md: '3', lg: '4', xl: '5' }}
        align={{ lg: 'end' }}
      >
        Text
      </Flex>,
    );
    expect(screen.getByText('Text')).toHaveClass(
      'flex flex-col md:flex-row lg:items-end gap-1 sm:gap-2 md:gap-3 lg:gap-4 xl:gap-5',
      { exact: true },
    );
  });

  it('takes the props of Box too', () => {
    render(
      <Flex grow span="2" hideBelow="md">
        Text
      </Flex>,
    );
    expect(screen.getByText('Text')).toHaveClass('min-w-0 flex-1 max-md:hidden col-span-2 flex', {
      exact: true,
    });
  });

  it('stays a list', () => {
    render(
      <Flex as="ul" gap="2">
        <Box as="li">One</Box>
        <Box as="li">Two</Box>
      </Flex>,
    );
    const list = screen.getByRole('list');
    expect(list).toHaveAttribute('role', 'list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(2);
  });

  it('lets a class of the app replace its own', () => {
    render(
      <Flex direction="column" align="center" gap="4" className="inline-flex flex-row gap-8">
        Text
      </Flex>,
    );
    expect(screen.getByText('Text')).toHaveClass('items-center inline-flex flex-row gap-8', {
      exact: true,
    });
  });

  it('gives its classes to a form with asChild, and the form keeps its name', () => {
    render(
      <Flex asChild direction="column" gap="4">
        <form aria-label="Newsletter" id="newsletter">
          <Button type="submit">Subscribe</Button>
        </form>
      </Flex>,
    );
    const form = screen.getByRole('form', { name: 'Newsletter' });
    expect(form).toHaveClass('flex flex-col gap-4', { exact: true });
    expect(form).toHaveAttribute('id', 'newsletter');
    expect(form).toContainElement(screen.getByRole('button', { name: 'Subscribe' }));
  });

  it('forwards its ref and spreads props', () => {
    const ref = createRef<HTMLElement>();
    render(<Flex ref={ref} role="group" aria-label="Actions" id="actions" />);
    expect(ref.current).toBe(screen.getByRole('group', { name: 'Actions' }));
    expect(ref.current).toHaveAttribute('id', 'actions');
  });

  it('ignores a value it does not know, from a template with no types', () => {
    const props = { gap: '7', direction: { md: 'row-reverse' } } as unknown as FlexProps;
    render(<Flex {...props}>Text</Flex>);
    expect(screen.getByText('Text')).toHaveClass('flex', { exact: true });
  });

  it('takes only the steps of the scale', () => {
    // @ts-expect-error there is no space.7
    const step: FlexProps = { gap: '7' };
    // @ts-expect-error the order on the screen is the one of the keyboard
    const reverse: FlexProps = { direction: 'row-reverse' };
    expect([step, reverse]).toHaveLength(2);
  });

  it.each([
    [
      'a row of buttons',
      <Flex key="row" role="group" aria-label="Actions" gap="2">
        <Button>Save</Button>
        <Button variant="ghost">Cancel</Button>
      </Flex>,
    ],
    [
      'a list',
      <Flex key="list" as="ul" direction="column" gap="2">
        <Box as="li">One</Box>
        <Box as="li">Two</Box>
      </Flex>,
    ],
    [
      'a form with asChild',
      <Flex key="form" asChild direction="column">
        <form aria-label="Newsletter">
          <Button type="submit">Subscribe</Button>
        </form>
      </Flex>,
    ],
  ])('has no axe violations: %s', async (_state, element) => {
    const { container } = render(element);
    expect(await axe(container)).toHaveNoViolations();
  });
});
