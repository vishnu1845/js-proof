## Definition

**`Reflect`** (ES2015) is a built-in object with one function for each [[proxy|Proxy]] trap: `Reflect.get`, `Reflect.set`, `Reflect.has`, `Reflect.deleteProperty`, `Reflect.ownKeys`, `Reflect.defineProperty`, `Reflect.apply`, `Reflect.construct` and the rest. Each one performs the **default** version of that operation. That makes it the natural way to forward an operation from a trap, and a cleaner functional API for things like `in`, `delete` and `new`.

## Example

```js run
const scout = { name: 'Armin' };
Object.freeze(scout);

console.log(Reflect.has(scout, 'name'), Reflect.ownKeys(scout));
console.log(Reflect.set(scout, 'name', 'Eren'), scout.name); // false instead of a TypeError
console.log(Reflect.defineProperty(scout, 'rank', { value: 1 })); // false instead of throwing

class Soldier {
  constructor(name) {
    this.name = name;
  }
}
const recruit = Reflect.construct(Soldier, ['Connie']); // like new Soldier('Connie')
console.log(recruit.name, Reflect.apply(Math.max, null, [3, 9, 4]));
```

```output
true ['name']
false Armin
false
Connie 9
```

## How it works

**Why use Reflect instead of the old ways?**

- **Booleans instead of exceptions:** `Reflect.set`, `Reflect.defineProperty` and `Reflect.deleteProperty` return `true`/`false`, while `obj.x = 1` (strict) and `Object.defineProperty` throw.
- **Functions instead of syntax:** `Reflect.has(obj, key)` for `in`, `Reflect.deleteProperty` for `delete`, `Reflect.construct` for `new` (with an optional `newTarget` for subclassing).
- **Exactly matching traps:** same names and arguments as the handler methods, so `get(...args) { return Reflect.get(...args); }` forwards perfectly.

**The receiver matters.** `get` and `set` traps receive a `receiver` (usually the proxy, or an object inheriting from it). Forwarding with `target[key]` loses it, so [[accessor-property|getters]] run with `this` = the target instead of the real object:

```js run
const user = {
  _name: 'Guest',
  get name() {
    return this._name;
  },
};

const broken = new Proxy(user, { get: (target, key) => target[key] });
const correct = new Proxy(user, {
  get: (target, key, receiver) => Reflect.get(target, key, receiver),
});

const admin1 = { __proto__: broken, _name: 'Erwin' };
const admin2 = { __proto__: correct, _name: 'Erwin' };
console.log(admin1.name, admin2.name);
```

```output
Guest Erwin
```

With `Reflect.get(target, key, receiver)`, the getter runs with `this` = `admin2`, as it would without a proxy.

**`Reflect.ownKeys`** is also the one-stop way to list every own key (strings and [[symbol|symbols]], [[enumerable|enumerable]] or not), which is why deep-copy and deep-freeze helpers use it.

## Key points

- **One `Reflect` function per trap,** doing the default behaviour.
- **Forward from traps with `Reflect.x(...args)`,** including the `receiver`.
- **Returns booleans** where the classic operations throw.
- **`Reflect.construct` and `Reflect.apply`** are function forms of `new` and calls.
- **`Reflect.ownKeys`** lists every own key.

## Remember

- In a trap: do your extra work, then `return Reflect.trapName(...arguments)`.
- Pass the `receiver` along, or getters see the wrong `this`.
