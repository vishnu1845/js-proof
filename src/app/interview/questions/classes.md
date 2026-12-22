## Remember

A **class** is a blueprint for creating objects with the same properties and methods. It is built on prototypes.

## Answer

Methods go on the prototype and are shared. Fields go on each instance. `extends` links two classes, and `super` calls the parent. It is not only sugar: private `#fields`, no call without `new`, and strict mode come with it.

## Add this

- In a child class you must call `super()` before you use `this`.
- I prefer composition for sharing behaviour, and `extends` only for a real "is a" relation.

## Proof

```js run
class Account {
  #balance = 0;

  deposit(amount) {
    this.#balance += amount;
    return this;
  }

  get balance() {
    return this.#balance;
  }
}

const account = new Account().deposit(50).deposit(20);
console.log(account.balance, Object.keys(account));
console.log(typeof Account, Object.hasOwn(account, 'deposit'));
```

```output
70 []
function false
```

## Trap

"JavaScript classes work like Java classes." Under the surface it is still prototypes: methods are looked up at run time, on a normal object.

## Follow-ups

### What are the four pillars of OOP?

- **Encapsulation:** data and methods in one unit, with private parts (`#balance`).
- **Abstraction:** hide the details and show only what is needed.
- **Inheritance:** a class gets the properties and methods of another class (`extends`).
- **Polymorphism:** the same method behaves differently in different classes.

### Does JavaScript support method overloading?

No. If two methods have the same name, the last one wins. Use default or rest parameters instead. Overriding a parent method in a child class does work.

### Private #field or an _underscore?

`#balance` is really private: reading it from outside is a syntax error. `_balance` is only a polite request.

### What is a static method?

A method on the class itself, like `Array.from`. Good for factories and helpers that don't need an instance.
