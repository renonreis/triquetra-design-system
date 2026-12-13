import { addons } from 'storybook/manager-api';
import { dark, light } from './theme';

addons.setConfig({
  theme: window.matchMedia('(prefers-color-scheme: dark)').matches ? dark : light,
});

// Storybook hardcodes "⋅ Storybook" as the tab title suffix; there is no option for it.
const brandTabTitle = () => {
  const title = document.title.replace(/(^|⋅ )Storybook$/, '$1Triquetra DS');
  if (title !== document.title) document.title = title;
};
new MutationObserver(brandTabTitle).observe(document.head, { childList: true, subtree: true });
brandTabTitle();
