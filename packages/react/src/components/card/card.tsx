import { ark, type HTMLArkProps } from '@ark-ui/react/factory';
import { createContext, forwardRef, useContext } from 'react';
import { cardVariants, type CardVariants } from './card.variants.js';

type CardStyles = ReturnType<typeof cardVariants>;
const CardContext = createContext<CardStyles | null>(null);

function useCardStyles(part: string): CardStyles {
  const styles = useContext(CardContext);
  if (!styles) throw new Error(`<Card.${part}> must be used inside <Card.Root>.`);
  return styles;
}

export interface CardRootProps extends HTMLArkProps<'div'>, CardVariants {}

const Root = forwardRef<HTMLDivElement, CardRootProps>(function CardRoot(
  { variant, size, className, ...props },
  ref,
) {
  const styles = cardVariants({ variant, size });
  return (
    <CardContext.Provider value={styles}>
      <ark.div ref={ref} className={styles.root({ className })} {...props} />
    </CardContext.Provider>
  );
});

export type CardHeaderProps = HTMLArkProps<'div'>;
const Header = forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader(
  { className, ...props },
  ref,
) {
  return <ark.div ref={ref} className={useCardStyles('Header').header({ className })} {...props} />;
});

export type CardTitleProps = HTMLArkProps<'h3'>;
const Title = forwardRef<HTMLHeadingElement, CardTitleProps>(function CardTitle(
  { className, ...props },
  ref,
) {
  return <ark.h3 ref={ref} className={useCardStyles('Title').title({ className })} {...props} />;
});

export type CardDescriptionProps = HTMLArkProps<'p'>;
const Description = forwardRef<HTMLParagraphElement, CardDescriptionProps>(function CardDescription(
  { className, ...props },
  ref,
) {
  return (
    <ark.p
      ref={ref}
      className={useCardStyles('Description').description({ className })}
      {...props}
    />
  );
});

export type CardBodyProps = HTMLArkProps<'div'>;
const Body = forwardRef<HTMLDivElement, CardBodyProps>(function CardBody(
  { className, ...props },
  ref,
) {
  return <ark.div ref={ref} className={useCardStyles('Body').body({ className })} {...props} />;
});

export type CardFooterProps = HTMLArkProps<'div'>;
const Footer = forwardRef<HTMLDivElement, CardFooterProps>(function CardFooter(
  { className, ...props },
  ref,
) {
  return <ark.div ref={ref} className={useCardStyles('Footer').footer({ className })} {...props} />;
});

/**
 * A surface that groups content and actions about one subject.
 *
 * ## When to use
 *
 * - For items of the same kind in a list or a grid: projects, plans, reports.
 * - To separate one part of a page from the rest, such as a form or a danger zone.
 *
 * ## When not to use
 *
 * - For a message about a status. Use `Alert`.
 * - For content that opens over the page. Use `Dialog`, or `Popover` when the page stays usable.
 * - To pick one of several options. A card is not a control: use `RadioGroup`.
 * - Around every section. A heading and space are often enough.
 *
 * ## Which variant
 *
 * - `outline` (default): part of the page. Use it for lists, grids and sections.
 * - `elevated`: one card above the page, such as a sign in form, or a card on a background where a
 *   border would fade.
 * - Do not mix the two in the same group.
 *
 * ## Which size
 *
 * The size changes the padding, the gaps and the title.
 *
 * - `md` (default) fits almost every card.
 * - `sm`: a dense grid or list of cards.
 * - `lg`: one card on a view with little else, such as a sign in form.
 * - Cards in the same group share a size.
 */
export const Card = {
  /** The surface. `size` sets the padding, the gaps and the size of the title. */
  Root,
  /** Groups the title and the description. */
  Header,
  /** Renders an `h3`. Use `asChild` to pick the right heading level for the page. */
  Title,
  /** One or two sentences under the title, in a softer color. Renders a `p`. */
  Description,
  /** The main content. */
  Body,
  /** The actions, in a row. */
  Footer,
};
