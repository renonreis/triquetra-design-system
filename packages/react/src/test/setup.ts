import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, expect } from 'vitest';
import { toHaveNoViolations } from './axe.js';

expect.extend({ toHaveNoViolations });

afterEach(() => {
  cleanup();
});

// jsdom gaps that Ark UI's positioned popovers (Select, Menu…) rely on.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver = ResizeObserverStub;
Element.prototype.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};

// jsdom counts the time of a frame from the start of its window, and `performance.now()` from the
// start of the process. Browsers use one clock for both, and so do the timers of Ark UI (Toast): here
// they would run late by the difference, over a second on a busy machine.
const requestFrame = globalThis.requestAnimationFrame;
globalThis.requestAnimationFrame = (callback) =>
  requestFrame(() => {
    callback(performance.now());
  });
