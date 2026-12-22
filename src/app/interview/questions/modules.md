## Remember

**ES modules** use `import` and `export` and are the standard. **CommonJS** uses `require` and is the old Node.js way.

## Answer

The imports of ES modules are known before the code runs, so tools can remove unused code: tree shaking. CommonJS exports with `module.exports` and loads while the code runs. ES modules work in browsers and in Node.

## Add this

- A module runs once, however often it is imported, and all importers share it. It is always in strict mode and has its own scope.
- Imports are live: if the module changes an exported variable, everybody sees it. `require` gives you the value at that moment.

## Proof

```js run
const source = 'export let count = 0; export const add = () => count++;';
const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));

const first = await import(url);
const second = await import(url);
first.add();
console.log(first === second, second.count);

try {
  first.count = 5;
} catch (error) {
  console.log(error.name);
}
```

```output
true 1
TypeError
```

## Trap

Saying "import copies the value". It is a live, read-only view of the variable in the other module.

## Follow-ups

### Named or default export?

I prefer named: the name is the same everywhere, and the editor can find and rename it.

### What happens with circular imports?

They are allowed, but you may read a variable before the other file has set it, and get a `ReferenceError`. Move the shared part to a third file.
