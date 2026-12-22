## Remember

An **arrow function** is a shorter function without its own `this`: it uses the `this` around it.

## Answer

It also has no `arguments` and can't be used with `new`. That makes it right for callbacks, and wrong for object methods that need `this`.

## Add this

- With one expression the result is returned without `return`. To return an object, put it in round brackets: `() => ({ id: 1 })`.
- Use rest parameters instead of `arguments`.

## Proof

```js run
const team = {
  name: 'Team 7',
  members: ['Naruto', 'Sakura'],
  list() {
    return this.members.map((member) => `${member} (${this.name})`);
  },
};
console.log(team.list());

const wrong = () => {
  id: 1;
};
const right = () => ({ id: 1 });
console.log(wrong(), right());
```

```output
['Naruto (Team 7)', 'Sakura (Team 7)']
undefined {id: 1}
```

## Trap

"Arrow functions are just a shorter syntax." The interviewer waits for `this`. Give one example where an arrow is right (a callback) and one where it is wrong (a method).

## Follow-ups

### Can an arrow function be a class field?

Yes: `handle = () => this.save()`. `this` is always the instance, so it can be passed as a listener. The price: every instance gets its own copy.

### Why can't you use new with it?

It has no `prototype` and no way to make a `this`. It throws a `TypeError`.
