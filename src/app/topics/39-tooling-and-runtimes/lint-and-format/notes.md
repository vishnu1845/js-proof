## Definition

**ESLint** reads your code and finds **possible bugs**: unused variables, missing `await`, `==`. **Prettier** only cares about the **look**: spaces, quotes, line breaks.

So nobody has to discuss style in reviews any more.

## Example

```js
// eslint.config.js
import js from '@eslint/js';

export default [
  js.configs.recommended,
  {
    rules: {
      eqeqeq: 'error',
      'no-unused-vars': 'warn',
    },
  },
];
```

## How it works

|            | ESLint                               | Prettier                   |
| ---------- | ------------------------------------ | -------------------------- |
| Question   | is this code right?                  | does it look tidy?         |
| Finds      | `if (a = 5)`, unused variables, `==` | long lines, mixed quotes   |
| Fixes      | some things (`--fix`)                | everything                 |
| You decide | which rules                          | almost nothing, on purpose |

**How can a program find bugs without running the code?** It reads the code as a tree (**AST**) and looks for patterns. Very simplified, only with text:

```js run
const rules = [
  { name: 'eqeqeq', pattern: /[^=!]==[^=]/, message: 'Use ===' },
  { name: 'no-var', pattern: /\bvar\b/, message: 'Use let or const' },
  { name: 'no-debugger', pattern: /\bdebugger\b/, message: 'Remove debugger' },
];

const code = ['var a = 1;', 'if (a == 2) start();', 'const b = a === 1;'];

code.forEach((line, i) => {
  for (const { name, pattern, message } of rules) {
    if (pattern.test(line)) console.log(`${i + 1}: ${message} (${name})`);
  }
});
```

```output
1: Use let or const (no-var)
2: Use === (eqeqeq)
```

**Where do they run?**

1. **In the editor** while you type, and Prettier when you save.
2. **Before a commit** (with `husky` and `lint-staged`), only for the changed files.
3. **In CI:** `eslint .` and `prettier --check .`. Nobody can forget it there.

## Key points

- **Don't let them fight.** ESLint for bugs, Prettier for the look. Turn style rules off in ESLint.
- **`// eslint-disable-next-line rule -- reason`:** always write the reason.
- **Useful rules:** `no-floating-promises` (with TypeScript), `eqeqeq`, `prefer-const`.
- **Faster newcomers:** Biome and Oxlint do both, or parts of it, written in Rust.

## Remember

- ESLint: bugs. Prettier: look.
- Editor, commit, CI.
