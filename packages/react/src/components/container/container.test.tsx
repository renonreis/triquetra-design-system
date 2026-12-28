import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { axe } from '../../test/axe.js';
import { Card } from '../card/index.js';
import { Container, type ContainerProps } from './container.js';

const PAGE = 'mx-auto w-full max-w-page px-5 md:px-8 lg:px-16';

describe('Container', () => {
  it('has the width and the sides of a page by default', () => {
    render(<Container>Text</Container>);
    const container = screen.getByText('Text');
    expect(container.tagName).toBe('DIV');
    expect(container).toHaveClass(PAGE, { exact: true });
  });

  it('is narrower for a text or a form, with the same sides on every screen', () => {
    render(<Container size="sm">Text</Container>);
    expect(screen.getByText('Text')).toHaveClass('mx-auto w-full max-w-xl px-5', { exact: true });
  });

  it.each<[ContainerProps, string]>([
    [{ py: '6' }, 'pt-6 pb-6'],
    [{ py: { initial: '6', lg: '12' } }, 'pt-6 lg:pt-12 pb-6 lg:pb-12'],
    [{ pt: '4' }, 'pt-4'],
    // One side on every screen.
    [{ py: '6', pt: '0' }, 'pt-0 pb-6'],
    [{ py: { initial: '6', lg: '12' }, pt: '10' }, 'pt-10 pb-6 lg:pb-12'],
    // One side from a width up: below it, `py` still holds.
    [{ py: '6', pt: { lg: '12' } }, 'pt-6 lg:pt-12 pb-6'],
    [
      { py: { initial: '6', md: '8', lg: '12' }, pb: { md: '10' } },
      'pt-6 md:pt-8 lg:pt-12 pb-6 md:pb-10',
    ],
  ])('%o gives "%s"', (props, classes) => {
    render(<Container {...props}>Text</Container>);
    expect(screen.getByText('Text')).toHaveClass(`${PAGE} ${classes}`, { exact: true });
  });

  it.each(['lg', 'sm'] as const)('lets a class of the app replace its width, in %s', (size) => {
    render(
      <Container size={size} py="6" className="max-w-md py-2">
        Text
      </Container>,
    );
    const container = screen.getByText('Text');
    expect(container).toHaveClass('mx-auto', 'w-full', 'max-w-md', 'py-2');
    expect(container).not.toHaveClass('max-w-page');
    expect(container).not.toHaveClass('max-w-xl');
    expect(container).not.toHaveClass('pt-6');
  });

  it('is the main part of the page, and hides below a width', () => {
    render(
      <Container as="main" hideBelow="sm">
        Text
      </Container>,
    );
    expect(screen.getByRole('main')).toHaveClass(`max-sm:hidden ${PAGE}`, { exact: true });
  });

  it('gives its classes to the child with asChild', () => {
    render(
      <Container asChild size="sm">
        <form aria-label="Sign in" id="sign-in" />
      </Container>,
    );
    const form = screen.getByRole('form', { name: 'Sign in' });
    expect(form).toHaveClass('mx-auto w-full max-w-xl px-5', { exact: true });
    expect(form).toHaveAttribute('id', 'sign-in');
  });

  it('forwards its ref and spreads props', () => {
    const ref = createRef<HTMLElement>();
    render(<Container ref={ref} as="section" aria-label="News" id="news" />);
    expect(ref.current).toBe(screen.getByRole('region', { name: 'News' }));
    expect(ref.current).toHaveAttribute('id', 'news');
  });

  it('ignores a value it does not know, from a template with no types', () => {
    const props = { size: 'xl', py: '7', pt: { lg: '9' } } as unknown as ContainerProps;
    render(<Container {...props}>Text</Container>);
    expect(screen.getByText('Text')).toHaveClass('mx-auto w-full', { exact: true });
  });

  // It is what a template with no type checking passes for data that is missing.
  it.each([
    [{ py: null }, PAGE],
    [{ py: '6', pt: null }, `${PAGE} pt-6 pb-6`],
  ])('takes null as no value: %o', (props, classes) => {
    render(<Container {...(props as unknown as ContainerProps)}>Text</Container>);
    expect(screen.getByText('Text')).toHaveClass(classes, { exact: true });
  });

  it('is not a child of Flex or Grid: it takes no grow and no span', () => {
    // @ts-expect-error grow is not part of ContainerProps
    const grow: ContainerProps = { grow: true };
    // @ts-expect-error span is not part of ContainerProps
    const span: ContainerProps = { span: '2' };
    expect([grow, span]).toHaveLength(2);
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <Container as="main" py="8">
        <Card.Root>
          <Card.Title>Reports</Card.Title>
        </Card.Root>
      </Container>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
