## Remember

JavaScript always passes **by value**. For an object, that value is a **reference** to the object.

## Answer

So a function can change the object it gets, and the caller sees it. But when the function assigns a new object to the parameter, the caller keeps the old one.

## Add this

- Some call it "pass by sharing": both sides hold the same object, but each has its own variable.
- To be safe, don't change what you get. Return a new object instead.

## Proof

```js run
function change(hero) {
  hero.power = 9001; // changes the shared object
  hero = { name: 'Frieza' }; // only changes the local variable
}

const goku = { name: 'Goku', power: 1 };
change(goku);
console.log(goku);
```

```output
{name: 'Goku', power: 9001}
```

## Trap

"Objects are passed by reference." If that were true, the second line would replace the object of the caller too. It doesn't.

## Follow-ups

### How do you stop a function from changing your object?

Give it a copy: `change(structuredClone(goku))`, or `{ ...goku }` when it is flat. Or freeze it.

### Why is const no help here?

`const` only blocks a new assignment to the variable. The object behind it can still be changed.
