import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'stack-and-queue',
    kind: 'write',
    title: 'Stack and Queue classes',
    level: 'medium',
    interview: true,
    prompt:
      'Write two classes. `Stack`: `push(item)`, `pop()` (last in, first out), `peek()` (the next item to pop), `size()` and `isEmpty()`. `Queue`: `enqueue(item)`, `dequeue()` (first in, first out), `peek()` (the next item to dequeue), `size()` and `isEmpty()`. Removing or peeking on an empty one returns `undefined`. Each instance keeps its own items.',
    starter: `class Stack {
  items = [];
  push(item) {
    this.items.push(item);
  }
  pop() {
    return this.items.shift();
  }
}

class Queue extends Stack {}
`,
    solution: `class Stack {
  #items = [];

  push(item) {
    this.#items.push(item);
    return this;
  }
  pop() {
    return this.#items.pop(); // last in, first out
  }
  peek() {
    return this.#items.at(-1);
  }
  size() {
    return this.#items.length;
  }
  isEmpty() {
    return this.#items.length === 0;
  }
}

class Queue {
  #items = [];

  enqueue(item) {
    this.#items.push(item);
    return this;
  }
  dequeue() {
    return this.#items.shift(); // first in, first out
  }
  peek() {
    return this.#items[0];
  }
  size() {
    return this.#items.length;
  }
  isEmpty() {
    return this.#items.length === 0;
  }
}
`,
    tests: `test('stack is last in, first out', () => {
  const stack = new Stack();
  stack.push('Zoro');
  stack.push('Sanji');
  stack.push('Nami');
  expect(stack.peek()).toBe('Nami');
  expect(stack.pop()).toBe('Nami');
  expect(stack.pop()).toBe('Sanji');
  expect(stack.size()).toBe(1);
});
test('queue is first in, first out', () => {
  const queue = new Queue();
  queue.enqueue('Zoro');
  queue.enqueue('Sanji');
  queue.enqueue('Nami');
  expect(queue.peek()).toBe('Zoro');
  expect(queue.dequeue()).toBe('Zoro');
  expect(queue.dequeue()).toBe('Sanji');
  expect(queue.size()).toBe(1);
});
test('empty structures', () => {
  const stack = new Stack();
  const queue = new Queue();
  expect(stack.isEmpty() && queue.isEmpty()).toBe(true);
  expect(stack.pop()).toBeUndefined();
  expect(queue.dequeue()).toBeUndefined();
  expect(stack.peek()).toBeUndefined();
  expect(queue.peek()).toBeUndefined();
});
test('instances do not share items', () => {
  const a = new Stack();
  const b = new Stack();
  a.push(1);
  expect(b.size()).toBe(0);
  expect(a.isEmpty()).toBe(false);
});`,
    hints: [
      'A stack adds and removes at the same end (`push`/`pop`); a queue adds at the end and removes from the front (`push`/`shift`).',
      'The next item: `at(-1)` for a stack, `[0]` for a queue.',
      'A `#items` private field keeps outside code from changing the order.',
    ],
    explanation:
      'Both classes wrap an array but use opposite ends for removal. Storing it in a private field means only the class methods can change it, so the LIFO/FIFO rules can\u2019t be broken from outside. (For huge queues, `shift` is O(n); a head index or linked list fixes that.)',
  },
  {
    id: 'lost-this-puzzle',
    kind: 'predict',
    title: 'Constructor returns and lost this',
    level: 'hard',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `class Marine {
  constructor(name) {
    this.name = name;
    return 42; // a primitive
  }
  salute() {
    return this.name + ' salutes';
  }
}

class Impostor {
  constructor() {
    this.name = 'Impostor';
    return { name: 'Smoker' }; // an object
  }
}

const garp = new Marine('Garp');
const fake = new Impostor();
console.log(garp.name, fake.name, fake instanceof Impostor);

const salute = garp.salute;
try {
  salute();
} catch (error) {
  console.log(error.name);
}
console.log(salute.call({ name: 'Koby' }));`,
    solution: `// Returning a primitive from a constructor is ignored: garp is the instance.
// Returning an object replaces the instance, so fake is a plain object, not an Impostor.
// A detached method has this = undefined (class code is strict): reading .name throws.
// call sets this explicitly.`,
    output: ['Garp Smoker false', 'TypeError', 'Koby salutes'],
    hints: [
      'A constructor that returns an object replaces the instance; a primitive return is ignored.',
      'Class bodies are strict, so a plain call gives `this === undefined`.',
    ],
    explanation:
      '`new` only uses a constructor\u2019s return value when it\u2019s an object. Methods don\u2019t carry `this` with them: calling one on its own leaves `this` undefined in strict class code, and `call` lets you provide it.',
  },
] satisfies Exercise[];
