import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'lazy-images',
    kind: 'write',
    title: 'Lazy images',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt:
      'Write `lazyLoad(images, Observer = IntersectionObserver)`. Each image has its real address in `data-src`. When it comes into view, put the address into `src`, remove `data-src`, and stop watching this image. Create only one observer. Start loading 200px early.',
    starter: `function lazyLoad(images, Observer = IntersectionObserver) {
  for (const image of images) {
    image.src = image.dataset.src;
  }
}
`,
    solution: `function lazyLoad(images, Observer = IntersectionObserver) {
  const observer = new Observer(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.src = target.dataset.src;
        target.removeAttribute('data-src');
        observer.unobserve(target);
      }
    },
    { rootMargin: '200px' },
  );
  for (const image of images) observer.observe(image);
}
`,
    tests: `const created = [];
class FakeObserver {
  watched = new Set();
  constructor(callback, options) { this.callback = callback; this.options = options; created.push(this); }
  observe(element) { this.watched.add(element); }
  unobserve(element) { this.watched.delete(element); }
  disconnect() { this.watched.clear(); }
  show(...targets) { this.callback(targets.map((target) => ({ target, isIntersecting: true })), this); }
  hide(...targets) { this.callback(targets.map((target) => ({ target, isIntersecting: false })), this); }
}
const image = (src) => { const img = document.createElement('img'); img.dataset.src = src; return img; };
const pixel = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
const images = [image(pixel), image(pixel), image(pixel)];
lazyLoad(images, FakeObserver);
const [observer] = created;
test('one observer watches all images', () => {
  expect(created.length).toBe(1);
  expect(observer.watched.size).toBe(3);
  expect(parseInt(observer.options?.rootMargin)).toBe(200);
});
test('nothing is loaded at first', () => {
  observer.hide(...images);
  expect(images.some((img) => img.hasAttribute('src'))).toBe(false);
});
test('loads what comes into view, once', () => {
  observer.show(images[1]);
  expect(images[1].getAttribute('src')).toBe(pixel);
  expect(images[1].hasAttribute('data-src')).toBe(false);
  expect(images[0].hasAttribute('src')).toBe(false);
  expect(observer.watched.has(images[1])).toBe(false);
  expect(observer.watched.size).toBe(2);
});`,
    hints: [
      'The callback gets a list. Handle each entry, and skip those with `isIntersecting: false`.',
      'After loading: `observer.unobserve(target)`.',
    ],
    explanation:
      'The callback also runs at the start with `isIntersecting: false`, so the check is needed. One observer for all images is cheaper than one for each.',
  },
] satisfies Exercise[];
