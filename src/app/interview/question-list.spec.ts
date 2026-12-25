import { PROBLEMS } from '@problems/problem-list';
import { lessonUrl } from '@topics/catalog';
import { TOPICS } from '@topics/topic-registry';
import { parseQuestion, spokenAnswer } from './parse-question';
import { QUESTION_CONTENT } from './question-content';
import { QUESTIONS } from './question-list';

const LESSONS = TOPICS.flatMap((topic) => topic.lessons.map((lesson) => lessonUrl(topic, lesson)));

describe('Interview questions', () => {
  it('are 50, each with its own content file', () => {
    const slugs = QUESTIONS.map(({ slug }) => slug);
    expect(slugs).toHaveLength(50);
    expect(new Set(slugs).size).toBe(50);
    expect(Object.keys(QUESTION_CONTENT).sort()).toEqual([...slugs].sort());
  });

  it('link only to lessons and problems that exist', () => {
    for (const { lessons, problems } of QUESTIONS) {
      lessons.forEach((url) => expect(LESSONS).toContain(url));
      problems.forEach((slug) => expect(PROBLEMS.map((one) => one.slug)).toContain(slug));
    }
  });

  it('have every part, and an answer short enough to say in 30 seconds', async () => {
    for (const { slug } of QUESTIONS) {
      const markdown = (await QUESTION_CONTENT[slug]()).default;
      const { remember, answer, addThis, proof, trap, followUps } = parseQuestion(markdown);
      expect(remember, `${slug}: Remember`).not.toBe('');
      expect(remember.split(/\s+/).length, `${slug}: words to remember`).toBeLessThanOrEqual(25);
      expect(answer, `${slug}: Answer`).not.toBe('');
      const spoken = spokenAnswer(markdown).split(/\s+/).length;
      expect(spoken, `${slug}: words to say`).toBeLessThanOrEqual(85);
      expect(addThis, `${slug}: Add this`).not.toBe('');
      expect(trap, `${slug}: Trap`).not.toBe('');
      expect(
        proof.some((block) => block.kind === 'run'),
        `${slug}: a runnable proof`,
      ).toBe(true);
      expect(followUps.length, `${slug}: follow-ups`).toBeGreaterThanOrEqual(2);
      followUps.forEach((item) => expect(item.answer, `${slug}: ${item.question}`).not.toBe(''));
    }
  });
});
