import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'payment-pillars',
    kind: 'write',
    title: 'All four pillars in one task',
    level: 'medium',
    interview: true,
    prompt:
      "Write `Payment` with `constructor(amount)`. The amount is private, and a getter `amount` reads it. An amount that isn't above 0 throws a `RangeError`. `fee()` returns 0, and `receipt()` returns `'<label>: <amount + fee>'`, where `label` is a getter that returns `'Payment'`. Then write `CardPayment` (label `'Card'`, fee 2% of the amount) and `UpiPayment` (label `'UPI'`, no fee), both with `extends`. Write `receipt()` only once.",
    starter: `class Payment {
  constructor(amount) {
    this.amount = amount;
  }
  receipt() {
    return 'Payment: ' + this.amount;
  }
}

class CardPayment extends Payment {}

class UpiPayment extends Payment {}
`,
    solution: `class Payment {
  #amount; // encapsulation

  constructor(amount) {
    if (!(amount > 0)) throw new RangeError('The amount must be above 0');
    this.#amount = amount;
  }

  get amount() {
    return this.#amount;
  }
  get label() {
    return 'Payment';
  }
  fee() {
    return 0;
  }

  // abstraction: one simple method, the steps are hidden
  receipt() {
    return \`\${this.label}: \${this.#amount + this.fee()}\`;
  }
}

// inheritance and polymorphism
class CardPayment extends Payment {
  get label() {
    return 'Card';
  }
  fee() {
    return this.amount * 0.02;
  }
}

class UpiPayment extends Payment {
  get label() {
    return 'UPI';
  }
}
`,
    tests: `test('polymorphism: the same call, different results', () => {
  const payments = [new Payment(100), new CardPayment(100), new UpiPayment(100)];
  expect(payments.map((payment) => payment.receipt())).toEqual(['Payment: 100', 'Card: 102', 'UPI: 100']);
});
test('encapsulation: the amount is protected', () => {
  const payment = new CardPayment(50);
  expect(payment.amount).toBe(50);
  expect(() => { 'use strict'; payment.amount = 1; }).toThrow(TypeError);
  expect(Object.keys(payment)).toEqual([]);
});
test('checks the amount', () => {
  for (const amount of [0, -5, NaN]) expect(() => new UpiPayment(amount)).toThrow(RangeError);
});
test('inheritance: receipt is written only once', () => {
  expect(new CardPayment(1)).toBeInstanceOf(Payment);
  expect(Object.hasOwn(CardPayment.prototype, 'receipt')).toBe(false);
  expect(Object.hasOwn(UpiPayment.prototype, 'receipt')).toBe(false);
});`,
    hints: [
      'A private field starts with `#`. A getter without a setter makes it read only from outside.',
      '`receipt()` in the parent uses `this.label` and `this.fee()`. The child only changes these two.',
      '`!(amount > 0)` also catches `NaN`.',
    ],
    explanation:
      'The parent knows the plan, the children know the details. A new kind of payment is one small class, and nothing else changes. That is the answer interviewers want to hear about polymorphism.',
  },
] satisfies Exercise[];
