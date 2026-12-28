import { extendTailwindMerge } from 'tailwind-merge';
import { createTV } from 'tailwind-variants/lite';

export type { VariantProps } from 'tailwind-variants/lite';

/**
 * `tv` that knows the names of our tokens, so a class the caller passes replaces ours. By default,
 * the merge only knows the names of Tailwind's own theme. A name missing here fails in
 * tokens/utilities.test.ts.
 */
export const tv = createTV({
  twMerge: extendTailwindMerge({
    // Our font sizes set no line height, unlike the ones of Tailwind, so they never replace one.
    override: { conflictingClassGroups: { 'font-size': [] } },
    extend: {
      theme: {
        radius: ['control', 'surface', 'overlay', 'button', 'checkbox', 'tabs'],
        ease: ['standard', 'emphasized'],
        'font-weight': ['regular'],
        container: ['page'],
      },
      classGroups: {
        h: [{ h: ['button-sm', 'button-md', 'button-lg'] }],
        'border-w': [{ border: ['focus'] }],
        'grid-cols': [{ 'grid-cols': ['2-1', '5-4'] }],
        duration: [{ duration: ['fast', 'normal', 'slow'] }],
        z: [{ z: ['overlay'] }],
      },
    },
  }),
});
