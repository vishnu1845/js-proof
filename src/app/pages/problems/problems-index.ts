import { afterNextRender, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { PracticeStore } from '@practice/practice-store';
import { findProblem, PROBLEMS } from '@problems/problem-list';

/** /problems: two short lists, what is solved, and the clues that lead to a pattern. */
@Component({
  imports: [NgIcon, RouterLink],
  selector: 'app-problems-index',
  styleUrl: './problems-index.scss',
  templateUrl: './problems-index.html',
})
export default class ProblemsIndex {
  private readonly store = inject(PracticeStore);
  /** Saved progress is read after the first render, so it matches the prerendered page. */
  private readonly ready = signal(false);

  protected readonly total = PROBLEMS.length;
  protected readonly tracks = [
    {
      id: 'logic',
      title: 'Logic',
      text: 'Numbers, strings, arrays, a linked list and a tree. In this order, each pattern first appears in its easiest form.',
      problems: PROBLEMS.filter(({ track }) => track === 'logic'),
    },
    {
      id: 'js',
      title: 'JavaScript coding round',
      text: 'The helpers frontend interviews ask you to build from scratch.',
      problems: PROBLEMS.filter(({ track }) => track === 'js'),
    },
  ];

  protected readonly status = computed(() => {
    const ready = this.ready();
    return Object.fromEntries(
      PROBLEMS.map(({ slug }) => [slug, ready ? this.store.get(`problems/${slug}`).status : 'new']),
    );
  });
  protected readonly solvedCount = computed(
    () => Object.values(this.status()).filter((status) => status === 'solved').length,
  );
  protected readonly nextUp = computed(
    () => PROBLEMS.find(({ slug }) => this.status()[slug] !== 'solved') ?? PROBLEMS[0],
  );

  /** From the words in the question to the idea that solves it. */
  protected readonly clues = [
    {
      clue: 'Find a pair, or "have I seen this before?"',
      idea: 'Remember in a Map',
      slug: 'two-sum',
    },
    { clue: 'Things that belong together', idea: 'A key in a Map', slug: 'group-anagrams' },
    { clue: 'How many times, same letters', idea: 'Frequency counter', slug: 'valid-anagram' },
    { clue: 'Compare from both ends, or in place', idea: 'Two pointers', slug: 'valid-palindrome' },
    {
      clue: 'Longest or shortest part without gaps',
      idea: 'Sliding window',
      slug: 'longest-unique-substring',
    },
    { clue: 'The input is sorted', idea: 'Binary search', slug: 'binary-search' },
    { clue: 'Nested, matching, undo', idea: 'Stack', slug: 'valid-parentheses' },
    { clue: 'Biggest, smallest, best so far', idea: 'Running best', slug: 'maximum-subarray' },
    { clue: 'Things that overlap', idea: 'Sort first', slug: 'merge-intervals' },
    {
      clue: 'Everything except this one',
      idea: 'Left and right parts',
      slug: 'product-except-self',
    },
    { clue: 'A chain of nodes', idea: 'Save next first', slug: 'reverse-linked-list' },
    { clue: 'Level by level, the shortest way', idea: 'Breadth first search', slug: 'tree-levels' },
    { clue: 'Nested data, however deep', idea: 'Recursion', slug: 'flatten-array' },
    { clue: 'Recursion is too slow', idea: 'Save the answers (DP)', slug: 'fibonacci' },
  ].map((item) => ({ ...item, problem: findProblem(item.slug)?.title }));

  constructor() {
    afterNextRender(() => this.ready.set(true));
  }
}
