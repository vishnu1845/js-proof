import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'payment-switcher',
    kind: 'write',
    title: 'A payment switcher',
    level: 'medium',
    interview: true,
    prompt:
      'Write `createCheckout()` with `register(name, strategy)` and `pay(name, amount)`. A strategy is `{ fee(amount), pay(total) }`. `pay` adds the fee to the amount, calls the strategy’s `pay(total)` and returns `{ method, total, receipt }` with the result of that call as `receipt`. Unknown methods and amounts that aren’t above 0 throw an `Error`. A name can’t be registered twice.',
    starter: `function createCheckout() {
  const strategies = {};
  return {
    register(name, strategy) {
      strategies[name] = strategy;
    },
    pay(name, amount) {
      if (name === 'card') return { method: 'card', total: amount, receipt: null };
    },
  };
}
`,
    solution: `function createCheckout() {
  const strategies = new Map();

  return {
    register(name, strategy) {
      if (strategies.has(name)) throw new Error(\`\${name} is already registered\`);
      strategies.set(name, strategy);
    },
    pay(name, amount) {
      const strategy = strategies.get(name);
      if (!strategy) throw new Error(\`Unknown payment method: \${name}\`);
      if (!(amount > 0)) throw new Error('The amount must be above 0');

      const total = amount + strategy.fee(amount);
      return { method: name, total, receipt: strategy.pay(total) };
    },
  };
}
`,
    tests: `const setup = () => {
  const checkout = createCheckout();
  checkout.register('card', { fee: (a) => a * 0.02, pay: (t) => \`card \${t}\` });
  checkout.register('upi', { fee: () => 0, pay: (t) => \`upi \${t}\` });
  return checkout;
};
test('each method has its own way', () => {
  expect(setup().pay('card', 100)).toEqual({ method: 'card', total: 102, receipt: 'card 102' });
  expect(setup().pay('upi', 100)).toEqual({ method: 'upi', total: 100, receipt: 'upi 100' });
});
test('unknown names, also strange ones', () => {
  for (const name of ['cash', 'toString', '__proto__']) expect(() => setup().pay(name, 10)).toThrow(Error);
});
test('checks the amount and double names', () => {
  for (const amount of [0, -5, NaN]) expect(() => setup().pay('upi', amount)).toThrow(Error);
  expect(() => setup().register('upi', {})).toThrow(Error);
});`,
    hints: [
      'With a `Map`, names like `toString` are no problem.',
      '`!(amount > 0)` also catches `NaN`.',
    ],
    explanation:
      'The checkout knows no payment method at all. A new one is a `register` call in another file: that\'s the "open/closed" idea of the last lesson.',
  },
] satisfies Exercise[];
