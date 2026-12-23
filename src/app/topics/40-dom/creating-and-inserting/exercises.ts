import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'render-users',
    kind: 'write',
    title: 'Render a list of users',
    level: 'easy',
    interview: true,
    env: 'dom',
    prompt:
      'Write `renderUsers(list, users)`. Put one `<li>` for each user into the `<ul>`: the name as text, and the class `online` if `user.online` is `true`. Old items disappear. If there are no users, show one `<li>` with the text `No users yet`. Names can contain `<`, so don’t use `innerHTML`.',
    starter: `function renderUsers(list, users) {
  for (const user of users) {
    list.innerHTML += \`<li>\${user.name}</li>\`;
  }
}
`,
    solution: `function renderUsers(list, users) {
  const createItem = (text, online = false) => {
    const item = document.createElement('li');
    item.textContent = text;
    item.classList.toggle('online', online);
    return item;
  };

  const items = users.map((user) => createItem(user.name, user.online === true));
  list.replaceChildren(...(items.length > 0 ? items : [createItem('No users yet')]));
}
`,
    tests: `const list = document.createElement('ul');
const texts = () => [...list.children].map((li) => li.textContent);
test('one item per user', () => {
  renderUsers(list, [{ name: 'Nami', online: true }, { name: 'Robin' }]);
  expect(texts()).toEqual(['Nami', 'Robin']);
  expect([...list.children].map((li) => li.classList.contains('online'))).toEqual([true, false]);
});
test('a second call replaces the first', () => {
  renderUsers(list, [{ name: 'Usopp' }]);
  expect(texts()).toEqual(['Usopp']);
});
test('names are text, not HTML', () => {
  renderUsers(list, [{ name: '<img src=x>' }]);
  expect(texts()).toEqual(['<img src=x>']);
  expect(list.querySelector('img')).toBe(null);
});
test('empty list', () => {
  renderUsers(list, []);
  expect(texts()).toEqual(['No users yet']);
});`,
    hints: [
      'Create the item, set `textContent`, collect all items in an array.',
      '`list.replaceChildren(...items)` removes the old ones and inserts the new ones in one step.',
    ],
    explanation:
      '`innerHTML +=` in a loop is bad twice: it reads and builds the whole list again each time, and it runs HTML from user names. `createElement` + `textContent` is safe and fast.',
  },
] satisfies Exercise[];
