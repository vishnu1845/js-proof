import { parseProblem } from './parse-problem';
import { PROBLEM_CONTENT } from './problem-content';
import { PROBLEMS } from './problem-list';
import { oneLine, watchProgram } from './watch-program';

// The code of every problem is proven in real browsers by scripts/check-problems.mjs
describe('Problems', () => {
  it('are 40, each with its own content file', () => {
    const slugs = PROBLEMS.map(({ slug }) => slug);
    expect(slugs).toHaveLength(40);
    expect(new Set(slugs).size).toBe(40);
    expect(Object.keys(PROBLEM_CONTENT).sort()).toEqual([...slugs].sort());
  });

  it('are read into their parts', async () => {
    const problem = parseProblem((await PROBLEM_CONTENT['two-sum']()).default);
    expect(problem.examples[0]).toEqual({
      call: 'twoSum([2, 7, 11, 15], 9)',
      returns: '[0, 1]',
      why: '2 + 7 is 9',
    });
    expect(problem.hints).toHaveLength(3);
    expect(problem.approaches.map(({ name, time }) => [name, time])).toEqual([
      ['Check every pair', 'O(n²)'],
      ['Remember in a Map', 'O(n)'],
    ]);
    expect(problem.followUps).toHaveLength(2);
  });
});

describe('watchProgram', () => {
  it('logs the call of a logic problem, and keeps the lines of a JavaScript one', () => {
    expect(watchProgram('code', 'run(1);', 'logic')).toBe('code\n\nconsole.log(run(1));');
    expect(watchProgram('code', 'a();\nb();', 'js')).toBe('code\n\na();\nb();');
  });

  it('puts a call that Prettier broke over lines back on one line', () => {
    expect(oneLine('merge([\n  [8, 10],\n  [1, 3],\n]);')).toBe('merge([[8, 10], [1, 3]])');
  });
});
