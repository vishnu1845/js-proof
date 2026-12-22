## Definition

A **[[constructor-function|constructor function]]** is a regular function meant to be called with `new` to build objects of one kind. It sets each object's own data with `this.x = ...`, and the methods they share go on its **`.prototype`** object, once. Before `class` (ES2015) this was the only way; classes still work exactly like this underneath.

## Example

```js run
function Ninja(name, village) {
  // own data: one copy per ninja
  this.name = name;
  this.village = village;
}

// shared method: one copy for all ninjas
Ninja.prototype.intro = function () {
  return `${this.name} of the ${this.village}`;
};

const naruto = new Ninja('Naruto', 'Leaf');
const gaara = new Ninja('Gaara', 'Sand');

console.log(naruto.intro());
console.log(gaara.intro());
console.log(naruto.intro === gaara.intro);
```

```output
Naruto of the Leaf
Gaara of the Sand
true
```

## How it works

`new Ninja(...)` links each new object to `Ninja.prototype` (lesson 5), so `naruto.intro` is found there. Data that differs per object goes on `this`; behaviour that's the same for all goes on the prototype.

A common mistake is defining methods **inside** the constructor: `this.intro = function () {...}`. It works, but every object gets its **own copy** of the function, which wastes memory and can't be changed for all objects in one place.

The same thing as a class:

```js run
class Ninja {
  constructor(name, village) {
    this.name = name;
    this.village = village;
  }

  intro() {
    // goes on Ninja.prototype, like above
    return `${this.name} of the ${this.village}`;
  }
}

const kakashi = new Ninja('Kakashi', 'Leaf');
console.log(kakashi.intro());
console.log(Object.hasOwn(Ninja.prototype, 'intro'));
```

```output
Kakashi of the Leaf
true
```

**Inheritance** with constructor functions needs two links: the child calls the parent constructor for the data, and the child's prototype links to the parent's prototype for the methods:

```js run
function Shinobi(name) {
  this.name = name;
}
Shinobi.prototype.intro = function () {
  return `I am ${this.name}`;
};

function Jonin(name, team) {
  Shinobi.call(this, name); // 1. parent's data on this object
  this.team = team;
}
Jonin.prototype = Object.create(Shinobi.prototype); // 2. methods: Jonin → Shinobi
Jonin.prototype.constructor = Jonin; // repair the link back
Jonin.prototype.lead = function () {
  return `${this.name} leads ${this.team}`;
};

const kakashi = new Jonin('Kakashi', 'Team 7');
console.log(kakashi.intro(), '/', kakashi.lead());
```

```output
I am Kakashi / Kakashi leads Team 7
```

`class Jonin extends Shinobi` with `super(name)` does both steps for you. Classes add more than looks: they must be called with `new`, their bodies are strict, and their methods aren't enumerable. So "classes are just syntax sugar" is mostly, not completely, true.

## Key points

- **Constructor functions** are called with `new`; names start with a capital letter.
- **Own data on `this`,** shared methods on `Fn.prototype`.
- **Methods inside the constructor** make a copy per object: avoid.
- **Inheritance:** `Parent.call(this, ...)` for data, `Object.create(Parent.prototype)` for methods, then fix `constructor`.
- **Classes do the same,** with stricter rules (`new` required, [[strict-mode|strict mode]], non-enumerable methods).

## Remember

- Data on `this`, methods on the prototype.
- A class is a constructor function with a nicer, stricter syntax.
