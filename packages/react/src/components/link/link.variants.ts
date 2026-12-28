import { tv } from '../../tv.js';

export const linkVariants = tv({
  base: [
    // The browser draws a thicker line on a larger text, up to the one of the hover.
    'decoration-1 underline-offset-2',
    // In a `Flex` or a `Grid` it is a box, at least 24 px tall for a finger, and as wide as its text.
    // Inside a sentence the browser ignores these.
    'size-fit min-h-6 max-w-full content-center',
    // The ring touches the link and has no round corners: further out it covers the letters next to
    // the link, and a round one covers the first and the last of its own.
    'focus-visible:focus-ring focus-visible:outline-offset-0',
  ],
  variants: {
    tone: {
      default: 'text-fg-link',
      muted: 'text-fg-muted transition-colors duration-fast hover:text-fg-default',
    },
    // The line is what tells a link from the text around it, also where both have the same color.
    underline: {
      always: 'underline hover:decoration-2',
      hover: 'inline-block no-underline hover:underline',
    },
  },
});
