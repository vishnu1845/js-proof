import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-slow-page',
    kind: 'fix',
    title: 'Make the page load faster',
    level: 'medium',
    interview: true,
    prompt:
      '`loadPage(api)` loads the user, and then the posts and friends of this user. It works, but posts and friends wait for each other without a reason. Make them load at the same time.',
    starter: `async function loadPage(api) {
  const user = await api.getUser();
  const posts = await api.getPosts(user.id);
  const friends = await api.getFriends(user.id);
  return { user, posts, friends };
}
`,
    solution: `async function loadPage(api) {
  const user = await api.getUser(); // the other two need the id
  const [posts, friends] = await Promise.all([api.getPosts(user.id), api.getFriends(user.id)]);
  return { user, posts, friends };
}
`,
    tests: `const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
function makeApi() {
  const log = [];
  const call = (name, result) => async (id) => {
    log.push('start ' + name + (id ?? ''));
    await wait(5);
    log.push('end ' + name);
    return result;
  };
  return { log, getUser: call('user', { id: 7 }), getPosts: call('posts', ['p']), getFriends: call('friends', ['f']) };
}
test('returns everything', async () => {
  expect(await loadPage(makeApi())).toEqual({ user: { id: 7 }, posts: ['p'], friends: ['f'] });
});
test('the user comes first, then both together', async () => {
  const api = makeApi();
  await loadPage(api);
  expect(api.log.slice(0, 2)).toEqual(['start user', 'end user']);
  expect(api.log.slice(2, 4).sort()).toEqual(['start friends7', 'start posts7']);
});`,
    hints: [
      'Which calls need `user.id`? Which of them need each other?',
      'Keep the first `await`. Put the other two into one `Promise.all`.',
    ],
    explanation:
      "The user must come first, because the others need its id. Posts and friends don't know each other, so they can share the waiting time.",
  },
] satisfies Exercise[];
