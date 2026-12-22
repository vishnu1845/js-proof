## Definition

**Implicit binding** is the rule for a method call, `obj.method()`: `this` is the object **right before the dot** (or before `[...]`) at the moment of the call. It's the most common rule, and the reason methods can use `this` to reach "their" object.

## Example

```js run
const naruto = {
  name: 'Naruto',
  chakra: 100,
  useJutsu(cost) {
    this.chakra -= cost;
    return `${this.name} has ${this.chakra} chakra left`;
  },
};

console.log(naruto.useJutsu(30));
console.log(naruto['useJutsu'](20));
```

```output
Naruto has 70 chakra left
Naruto has 50 chakra left
```

## How it works

When the engine sees `naruto.useJutsu(30)`, it first reads the property `useJutsu` from `naruto`, and remembers `naruto` as the **base** of that reference. Then it calls the function with `this = naruto`.

Only the **last** object before the dot counts:

```js run
const team = {
  name: 'Team 7',
  leader: {
    name: 'Kakashi',
    intro() {
      return `I am ${this.name}`;
    },
  },
};

console.log(team.leader.intro()); // this = team.leader, not team
```

```output
I am Kakashi
```

Where the function was **defined** doesn't matter. A function written outside and attached later works the same way, and so does a method found on the prototype: `this` is the object you called it on, not the prototype it came from (Topic 20).

Because `this` is the object, a method can **return `this`**, so calls can be chained:

```js run
const scroll = {
  text: '',
  write(word) {
    this.text += word;
    return this; // the same object, ready for the next call
  },
};

console.log(scroll.write('Shadow ').write('Clone').text);
```

```output
Shadow Clone
```

The binding only lasts for **that one call**. Take the method out of the object, and the next call has no object before the dot (lesson 4).

## Key points

- **`obj.method()` → `this` is `obj`,** the object before the dot.
- **Bracket calls count too:** `obj['method']()`.
- **Nested objects:** only the last object before the dot counts.
- **Where the function was written doesn't matter,** only how it's called.
- **Return `this`** to allow chained calls.
- **The binding lasts for one call;** it isn't stored in the function.

## Remember

- In `obj.method()`, `this` is `obj`.
- With `a.b.c()`, it's `a.b`: the last object before the dot.
