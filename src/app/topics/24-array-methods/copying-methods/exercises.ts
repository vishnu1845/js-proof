import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-playlist',
    kind: 'fix',
    title: 'State that must not change',
    level: 'medium',
    interview: true,
    prompt:
      'These three functions update a playlist in app state. Each must return a **new** array and leave `songs` alone. All three change it. Fix them.',
    starter: `function reversed(songs) {
  return songs.reverse();
}

function rename(songs, index, title) {
  songs[index] = title;
  return songs;
}

function insertAt(songs, index, title) {
  songs.splice(index, 0, title);
  return songs;
}
`,
    solution: `function reversed(songs) {
  return songs.toReversed();
}

function rename(songs, index, title) {
  return songs.with(index, title);
}

function insertAt(songs, index, title) {
  return songs.toSpliced(index, 0, title);
}
`,
    tests: `const songs = ['Blue Bird', 'Silhouette', 'Sign'];
const same = () => expect(songs).toEqual(['Blue Bird', 'Silhouette', 'Sign']);
test('reversed', () => {
  expect(reversed(songs)).toEqual(['Sign', 'Silhouette', 'Blue Bird']);
  same();
});
test('rename', () => {
  expect(rename(songs, 1, 'Haruka Kanata')).toEqual(['Blue Bird', 'Haruka Kanata', 'Sign']);
  same();
});
test('insertAt', () => {
  expect(insertAt(songs, 0, 'Wind')).toEqual(['Wind', 'Blue Bird', 'Silhouette', 'Sign']);
  expect(insertAt(songs, 3, 'Wind')).toEqual(['Blue Bird', 'Silhouette', 'Sign', 'Wind']);
  same();
});`,
    hints: [
      'Each method here has a partner that copies.',
      '`reverse` → `toReversed`, `list[i] = x` → `with`, `splice` → `toSpliced`.',
    ],
    explanation:
      'The copying methods take the same arguments as the old ones, but give you a new array. So the old state stays as it was, and the framework can see that something changed.',
  },
  {
    id: 'same-array-puzzle',
    kind: 'predict',
    title: 'Same array or a new one?',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const a = [2, 1];
const b = a.toSorted();
const c = a.sort();

console.log(a === b, a === c);
console.log(a);

const d = [[1], [2]].toReversed();
const e = d.with(0, d[1]);
e[0].push(9);
console.log(d);`,
    solution: `// toSorted makes a new array, sort returns a itself (now sorted).
// e is a new array, but e[0] and d[1] are the same inner array.`,
    output: ['false true', '[1, 2]', '[[2], [1, 9]]'],
    hints: [
      'Which of the two methods returns the array it was called on?',
      '`d` is `[[2], [1]]`. Which inner array is `e[0]`?',
    ],
    explanation:
      'The outer array is new, the inner ones are shared: `e[0]` is `d[1]`, so the `push` shows up in `d`. The copying methods make shallow copies.',
  },
] satisfies Exercise[];
