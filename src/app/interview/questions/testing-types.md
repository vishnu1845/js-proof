## Remember

**Unit**: one function. **Integration**: some parts together. **End-to-end**: the whole app in a real browser.

## Answer

Unit tests are fast and tell me exactly what broke. End-to-end tests are slow, but they prove that a user can really log in and pay. So I write many small tests, fewer integration tests, and only a few end-to-end tests for the most important ways through the app.

## Add this

- Test what the user sees or what the function returns, not how it works inside. Then you can change the code without changing its tests.
- A **mock** takes the place of something slow or random, like the network or the clock.

## Proof

```js run
async function greet(id, loadHero) {
  const hero = await loadHero(id);
  return hero ? `Hi, ${hero.name}!` : 'Who are you?';
}

// A unit test: the network is replaced by a mock
const loadHero = async (id) => (id === 7 ? { name: 'Naruto' } : null);

function check(name, got, wanted) {
  console.log(got === wanted ? '✓' : '✗', name);
}
check('greets a hero', await greet(7, loadHero), 'Hi, Naruto!');
check('knows when there is no hero', await greet(1, loadHero), 'Who are you?');
```

```output
✓ greets a hero
✓ knows when there is no hero
```

## Trap

"We have 100% coverage, so there are no bugs." Coverage says which lines **ran**, not whether anybody checked the result.

## Follow-ups

### What is TDD?

Test-driven development: write a test that fails, write just enough code to make it pass, then clean up. Red, green, refactor.

### Which tools do you know?

Vitest or Jest for unit and integration tests, Playwright or Cypress for end-to-end. Testing Library helps to find elements the way a user does: by role and text.

### A test fails only sometimes. What do you do?

It is "flaky". Usually it waits for a fixed time or depends on another test. Wait for a condition instead ("until the list is visible"), and let every test set up its own data.
