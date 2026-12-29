import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { BUILDS } from '@builds/build-list';
import { ProgressStore } from '@core/progress/progress-store';
import { QUESTIONS } from '@interview/question-list';
import { StepThrough } from '@practice/step-through/step-through';
import { PROBLEMS } from '@problems/problem-list';
import { Catalog, isLive, topicNumber } from '@topics/catalog';

const DEMO = {
  code: `function sort(numbers) {
  for (let end = numbers.length - 1; end > 0; end--) {
    for (let i = 0; i < end; i++) {
      if (numbers[i] > numbers[i + 1]) {
        [numbers[i], numbers[i + 1]] = [numbers[i + 1], numbers[i]];
      }
    }
  }
  return numbers;
}`,
  call: 'sort([5, 2, 9, 1])',
};

/** Home: the pitch, four ways in, the step-through player, and the full 52-topic map. */
@Component({
  imports: [RouterLink, NgIcon, StepThrough],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export default class Home {
  protected readonly catalog = inject(Catalog);
  protected readonly progress = inject(ProgressStore);

  protected readonly questionCount = QUESTIONS.length;
  protected readonly problemCount = PROBLEMS.length;
  protected readonly buildCount = BUILDS.length;
  protected readonly demo = DEMO;
  protected readonly ways = [
    {
      url: this.catalog.lessonPath[0]?.url ?? '/',
      icon: 'lucideBookOpen',
      title: 'Learn the language',
      text: 'Topic by topic, from the first variable to the event loop. Every example runs.',
    },
    {
      url: '/interview',
      icon: 'lucideMessagesSquare',
      title: `Prepare in ${QUESTIONS.length} questions`,
      text: 'Answer out loud, compare, rate yourself. What you missed comes back.',
    },
    {
      url: '/problems',
      icon: 'lucidePuzzle',
      title: `Solve ${PROBLEMS.length} problems`,
      text: 'Fewer, but each teaches a pattern. Then watch the solution run.',
    },
    {
      url: '/build',
      icon: 'lucideHammer',
      title: `Build ${BUILDS.length} interfaces`,
      text: 'Tabs, modal, autocomplete: the UI round, with a live preview and hidden tests.',
    },
  ];

  protected readonly topicNumber = topicNumber;
  protected readonly isLive = isLive;

  private readonly firstLessonUrl = this.catalog.lessonPath[0]?.url;

  protected readonly liveTopicCount = this.catalog.topics.filter(isLive).length;
  /** The first topic that isn't fully built yet: what the site works on next. */
  protected readonly nextTopicId = this.catalog.topics.find((topic) => !isLive(topic))?.id;

  /** How much of a topic is built, for the thin bar under each row. */
  protected builtShare(topic: { lessons: unknown[]; outline: unknown[] }): string {
    return `${Math.round((topic.lessons.length / topic.outline.length) * 100)}%`;
  }

  /** No button until there is a lesson to open. */
  protected readonly startUrl = computed(
    () => this.progress.lastLessonUrl() ?? this.firstLessonUrl,
  );
  protected readonly startLabel = computed(() =>
    this.progress.lastLessonUrl() ? 'Continue where you left off' : 'Start with topic 01',
  );
}
