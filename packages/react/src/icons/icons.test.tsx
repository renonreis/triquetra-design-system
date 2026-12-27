import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ICON_PATHS, Icon, type IconName } from './icons.js';

const root = dirname(createRequire(import.meta.url).resolve('remixicon/package.json'));

/** Where each icon lives in the pinned `remixicon` package. */
const SOURCES: Record<IconName, string> = {
  'arrow-down-s-line': 'Arrows/arrow-down-s-line.svg',
  'check-line': 'System/check-line.svg',
  'subtract-line': 'System/subtract-line.svg',
  'close-line': 'System/close-line.svg',
  'information-line': 'System/information-line.svg',
  'checkbox-circle-line': 'System/checkbox-circle-line.svg',
  'alert-line': 'System/alert-line.svg',
  'close-circle-line': 'System/close-circle-line.svg',
  'megaphone-line': 'Business/megaphone-line.svg',
  'star-line': 'System/star-line.svg',
};

const names = Object.keys(ICON_PATHS) as IconName[];

describe('icons (Remix Icon, spec 0011)', () => {
  it('copies only the icons the components draw', () => {
    expect(names.toSorted()).toEqual(Object.keys(SOURCES).toSorted());
  });

  it('uses remixicon 4.9.1', () => {
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { version: string };
    expect(pkg.version).toBe('4.9.1');
  });

  it.each(names)('%s has the same path data as the pinned SVG', (name) => {
    const svg = readFileSync(join(root, 'icons', SOURCES[name]), 'utf8');
    expect(svg).toContain('viewBox="0 0 24 24"');
    const paths = [...svg.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
    expect(paths).toEqual([ICON_PATHS[name]]);
  });

  it.each(names)('%s renders decorative, in currentColor, on the 24 px grid', (name) => {
    const { container } = render(<Icon name={name} />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24');
    expect(svg).toHaveAttribute('fill', 'currentColor');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('focusable', 'false');
    expect(svg).toHaveAttribute('data-icon', name);
    expect(svg).toHaveAttribute('width', '100%');
    expect(svg?.querySelectorAll('path')).toHaveLength(1);
  });

  it('takes a size and keeps aria-hidden and focusable', () => {
    const { container } = render(
      <Icon name="close-line" width={16} height={16} aria-hidden={false} focusable data-icon="x" />,
    );
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('width', '16');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('focusable', 'false');
    expect(svg).toHaveAttribute('data-icon', 'x');
  });
});
