import { test } from "node:test";
import assert from "node:assert/strict";
import { createEngine } from "../lib/engine";

const stub = (extra: object = {}): any => ({
  dataset: {}, children: [], attributes: {}, style: { setProperty() {} }, textContent: "x",
  classList: {
    names: new Set<string>(),
    add(n: string) { this.names.add(n); },
    remove(n: string) { this.names.delete(n); },
    contains(n: string) { return this.names.has(n); },
  },
  getBoundingClientRect: () => ({ left: 0, top: 100, bottom: 200, width: 200, height: 100 }),
  hasAttribute: () => false, setAttribute() {}, appendChild() {}, remove() {}, querySelector: () => stub(),
  ...extra,
});

test("a jump shows hidden elements at once, normal scrolling leaves them to the cursors", () => {
  const g = globalThis as any;
  const old = { window: g.window, document: g.document, IntersectionObserver: g.IntersectionObserver, requestAnimationFrame: g.requestAnimationFrame, cancelAnimationFrame: g.cancelAnimationFrame };
  const scroll: (() => void)[] = [];
  let see: (el: any) => void = () => {};
  const root = stub();
  root.classList.add("build-mode");
  const [slow, queued, landed] = [stub(), stub(), stub()];
  try {
    g.document = { documentElement: root, body: stub(), querySelectorAll: () => [slow, queued, landed], createElement: () => stub(), getElementById: () => null };
    g.window = {
      innerWidth: 1200, innerHeight: 800, scrollX: 0, scrollY: 0, matchMedia: () => ({ matches: false }),
      addEventListener: (n: string, fn: () => void) => { if (n === "scroll") scroll.push(fn); },
      removeEventListener() {}, setTimeout: (fn: () => void, ms: number) => { if (ms === 600) fn(); return 0; }, clearTimeout() {},
    };
    g.requestAnimationFrame = () => 0;
    g.cancelAnimationFrame = () => {};
    g.IntersectionObserver = class {
      constructor(cb: (e: any[]) => void) { see = (target) => cb([{ target, isIntersecting: true, boundingClientRect: { bottom: 200 } }]); }
      observe() {}
      disconnect() {}
    };
    const scrollTo = (y: number) => { g.window.scrollY = y; scroll.forEach((fn) => fn()); };
    const built = (el: any) => el.classList.contains("is-built");

    const engine = createEngine();
    scrollTo(100);
    see(queued);
    assert.equal(built(queued), false);
    scrollTo(3000);
    see(landed);
    assert.equal(built(queued), true);
    assert.equal(built(landed), true);
    assert.equal(built(slow), false); // still off screen
    engine.destroy();
  } finally {
    Object.assign(g, old);
  }
});
