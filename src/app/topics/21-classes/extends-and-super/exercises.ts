import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'shape-hierarchy',
    kind: 'write',
    title: 'A small shape hierarchy',
    level: 'medium',
    interview: true,
    prompt:
      "Write `Shape` with `constructor(name)`, an `area()` that returns `0`, and `describe()` returning `'<name> with area <area rounded to 2 decimals>'`. Write `Circle extends Shape` (`new Circle(r)`, name `'circle'`) and `Rectangle extends Shape` (`new Rectangle(w, h)`, name `'rectangle'`), each overriding `area()`. Then `Square extends Rectangle` (`new Square(side)`, name `'square'`). `describe()` must only be written once.",
    starter: `class Shape {
  constructor(name) {
    this.name = name;
  }
  area() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius) {
    this.radius = radius;
    super('circle');
  }
}
`,
    solution: `class Shape {
  constructor(name) {
    this.name = name;
  }
  area() {
    return 0;
  }
  describe() {
    return \`\${this.name} with area \${this.area().toFixed(2)}\`; // calls the subclass's area
  }
}

class Circle extends Shape {
  constructor(radius) {
    super('circle'); // before using this
    this.radius = radius;
  }
  area() {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle extends Shape {
  constructor(width, height, name = 'rectangle') {
    super(name);
    this.width = width;
    this.height = height;
  }
  area() {
    return this.width * this.height;
  }
}

class Square extends Rectangle {
  constructor(side) {
    super(side, side, 'square');
  }
}
`,
    tests: `test('circle', () => {
  expect(new Circle(1).describe()).toBe('circle with area 3.14');
});
test('rectangle and square', () => {
  expect(new Rectangle(2, 3).describe()).toBe('rectangle with area 6.00');
  expect(new Square(4).describe()).toBe('square with area 16.00');
});
test('inheritance chain', () => {
  const square = new Square(2);
  expect(square).toBeInstanceOf(Rectangle);
  expect(square).toBeInstanceOf(Shape);
  expect(Object.hasOwn(Square.prototype, 'describe')).toBe(false);
  expect(new Shape('blob').describe()).toBe('blob with area 0.00');
});`,
    hints: [
      'Call `super(...)` before touching `this` in a child constructor.',
      'Put `describe()` in `Shape`; it calls `this.area()`, which finds the subclass\u2019s override.',
      '`Square` can reuse `Rectangle` by passing the side twice.',
    ],
    explanation:
      'The base class defines the shared behaviour once; each subclass only supplies what differs. Because `describe` calls `this.area()`, it picks up whichever override the instance has. That\u2019s polymorphism.',
  },
  {
    id: 'super-puzzle',
    kind: 'predict',
    title: 'Order of construction',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `const log = [];

class Parent {
  parentField = log.push('parent field');
  constructor() {
    log.push('parent constructor');
  }
  greet() {
    return 'parent greet';
  }
}

class Child extends Parent {
  childField = log.push('child field');
  constructor() {
    log.push('child before super');
    super();
    log.push('child after super');
  }
  greet() {
    return 'child + ' + super.greet();
  }
}

const child = new Child();
console.log(log);
console.log(child.greet(), Object.getPrototypeOf(Child) === Parent);`,
    solution: `// The child constructor starts, then super() runs: parent fields, then the parent constructor.
// When super() returns, the child's fields are created, then the rest of the child constructor runs.
// super.greet() calls the parent method. Child's own prototype is Parent (static inheritance).`,
    output: [
      "['child before super', 'parent field', 'parent constructor', 'child field', 'child after super']",
      'child + parent greet true',
    ],
    hints: [
      'Code before `super()` runs first (it just can\u2019t use `this`).',
      'Fields of a class are created right before its constructor body (base) or right after `super()` (derived).',
    ],
    explanation:
      'Construction goes: child constructor start → parent fields → parent constructor → child fields → rest of child constructor. `super.greet()` reaches the parent\u2019s method, and `extends` also links the constructors themselves.',
  },
] satisfies Exercise[];
