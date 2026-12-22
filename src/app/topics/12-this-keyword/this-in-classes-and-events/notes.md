## Definition

In a **class method**, `this` is the instance it's called on. In a normal **event handler**, it is the element that has the listener.

A method that you pass as a callback loses its `this`. An arrow function uses the outer `this`.

## Example

A class method loses `this` when taken out; an arrow class field doesn't:

```js run
class Ninja {
  constructor(name) {
    this.name = name;
  }

  intro() {
    return `I am ${this.name}`;
  }

  introArrow = () => `I am ${this.name}`; // a class field: one arrow per instance
}

const itachi = new Ninja('Itachi');
const { intro, introArrow } = itachi;

console.log(itachi.intro());
try {
  intro();
} catch (error) {
  console.log(error.name);
}
console.log(introArrow());
```

```output
I am Itachi
TypeError
I am Itachi
```

## How it works

A class body is always [[strict-mode|strict mode]], and a class must be called with `new`. A method like `intro()` lives on the prototype and gets `this` from its call. In a handler, `this` is the same as `event.currentTarget`.

**Classes.** Methods written in the class body (`intro() {}`) go on `Ninja.prototype`, shared by all instances. Called as `itachi.intro()`, `this` is `itachi`. Taken out, it's a plain call in strict code: `this` is `undefined`, and `this.name` throws.

A **class field** (ES2022) like `introArrow = () => ...` is set up in the constructor, for **each instance**. The arrow is created while `this` is the new instance, so it keeps that `this` forever. That's why arrow fields are popular for methods you pass around (event handlers, callbacks). The cost: one function per instance instead of one shared on the prototype. The older alternative is `this.intro = this.intro.bind(this)` in the constructor.

**Event handlers.** `addEventListener` calls a regular function with `this` = the element the listener was added to, the same as `event.currentTarget`:

```js run dom
const button = document.createElement('button');
button.textContent = 'Rasengan';

button.addEventListener('click', function () {
  console.log(this === button, this.textContent);
});
button.addEventListener('click', () => {
  console.log(this); // the arrow uses the module's top-level this
});

button.click();
```

```output
true Rasengan
undefined
```

In a class, you usually want the **instance**, not the element, so you use an arrow (field or inline) and read the element from `event.currentTarget` when you need it. Frameworks like Angular call your methods on the component, so `this` there is the component.

## Key points

- **Class bodies are strict;** classes must be called with `new`.
- **Prototype methods get `this` from the call:** taken out, `this` is `undefined`.
- **Arrow class fields (ES2022)** keep `this` = the instance; one copy per instance.
- **Or bind in the constructor:** `this.fn = this.fn.bind(this)`.
- **Regular event handler:** `this` = the element with the listener (`event.currentTarget`).
- **Arrow event handler:** `this` from outside; use `event.currentTarget` for the element.

## Remember

- A class method passed as a callback loses `this`; an arrow field doesn't.
- In a regular event handler, `this` is `event.currentTarget`.
