## Definition

The **four pillars of OOP** are **encapsulation** (keep data and methods together), **abstraction** (hide the details), **inheritance** (take over from a parent) and **polymorphism** (same method, different behavior).

OOP means object-oriented programming: you build a program from objects that have data (properties) and behavior (methods).

## Example

```js run
class Hero {
  #hp = 100; // encapsulation: data and methods in one unit, hp is private

  constructor(name) {
    this.name = name;
  }

  // abstraction: the caller only knows "takeHit", not how it is calculated
  takeHit(power) {
    this.#hp = Math.max(0, this.#hp - power);
    return this.#hp;
  }

  attack() {
    return `${this.name} attacks`;
  }
}

// inheritance: Saiyan gets everything from Hero
class Saiyan extends Hero {
  // polymorphism: the same method, another behavior
  attack() {
    return `${this.name} fires a Kamehameha`;
  }
}

const team = [new Hero('Krillin'), new Saiyan('Goku')];
console.log(team.map((hero) => hero.attack()));
console.log(team[1].takeHit(30));
```

```output
['Krillin attacks', 'Goku fires a Kamehameha']
70
```

## How it works

| Pillar            | One line                                                     | In JavaScript                                      |
| ----------------- | ------------------------------------------------------------ | -------------------------------------------------- |
| **Encapsulation** | wrap data and methods into one unit and control the access   | classes, `#private`, closures, getters and setters |
| **Abstraction**   | hide the internal details and show only what is needed       | a few public methods, the rest private             |
| **Inheritance**   | pass properties and methods from a parent to a child         | `extends`, prototypes                              |
| **Polymorphism**  | the same method behaves differently, depending on the object | overriding a method                                |

**Encapsulation or abstraction?** They sound alike. Encapsulation **protects** the data: nobody outside can change `#hp`. Abstraction makes it **simple to use**: you press a button on the coffee machine and don't have to know what happens inside.

**Overriding and overloading:**

- **Method overriding:** the child class has its own version of a parent method. JavaScript can do that, see `attack` above.
- **Method overloading:** several methods with the same name but different parameters. JavaScript **can't** do that: the last one wins. You use default or rest parameters instead.

```js run
class Calculator {
  add(a, b) {
    return a + b;
  }
  add(a, b, c) {
    return a + b + c; // this one replaces the first
  }
  sum(...numbers) {
    return numbers.reduce((total, n) => total + n, 0); // the JavaScript way
  }
}

const calculator = new Calculator();
console.log(calculator.add(2, 3));
console.log(calculator.sum(2, 3), calculator.sum(2, 3, 4));
```

```output
NaN
5 9
```

## Key points

- **JavaScript is prototype-based.** Classes are the modern way to write it, but under the hood a child is **linked** to its parent, not copied.
- **Encapsulation also works without classes:** a closure hides variables, too.
- **Prefer composition over inheritance.** "Has a" is more flexible than "is a": give a hero a weapon object instead of building the class `HeroWithSword`.
- **In the interview:** name all four, then explain one with a small example, like the heroes above.

## Remember

- Encapsulation protects, abstraction hides, inheritance takes over, polymorphism behaves differently.
- Overriding: yes. Overloading: no.
