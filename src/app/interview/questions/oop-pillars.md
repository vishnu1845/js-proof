## Remember

The four pillars of OOP: **encapsulation** hides data, **abstraction** hides complexity, **inheritance** reuses code, **polymorphism** gives one method many forms.

## Answer

In JavaScript: private fields like `#balance` give encapsulation. A simple method like `pay()` that hides many steps is abstraction. `extends` is inheritance, built on prototypes. And when a child class overrides `attack()`, the same call does different things: that is polymorphism.

## Add this

- JavaScript has no `interface` and no `abstract` keyword. TypeScript adds both, for checking only.
- Prefer composition to deep inheritance: give an object what it needs, instead of a long family tree.

## Proof

```js run
class Fighter {
  #power; // encapsulation: nobody outside can read it
  constructor(name, power) {
    this.name = name;
    this.#power = power;
  }
  attack() {
    return `${this.name} hits with ${this.#power}`;
  }
}
class Saiyan extends Fighter {
  attack() {
    return `${super.attack()} and a Kamehameha`; // polymorphism
  }
}

for (const one of [new Fighter('Krillin', 5), new Saiyan('Goku', 9)]) console.log(one.attack());
```

```output
Krillin hits with 5
Goku hits with 9 and a Kamehameha
```

## Trap

Mixing up abstraction and encapsulation. Encapsulation protects the data. Abstraction shows only a simple way to use it.

## Follow-ups

### Can one class extend two classes?

No, only one. For more, use composition or a mixin: a function that takes a class and returns an extended one.

### Does JavaScript have method overloading?

No. A second method with the same name replaces the first. Use default or rest parameters.
