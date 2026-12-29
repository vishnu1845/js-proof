import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { BUILDS } from '@builds/build-list';
import { ProgressStore } from '@core/progress/progress-store';
import { QUESTIONS } from '@interview/question-list';
import { PROBLEMS } from '@problems/problem-list';
import { Catalog, isLive, topicNumber } from '@topics/catalog';
import { Logo } from '../logo/logo';

/** The main links, then every topic, generated from the registry: every part and topic, live ones as links. */
@Component({
  imports: [RouterLink, RouterLinkActive, NgIcon, Logo],
  selector: 'app-sidebar',
  styleUrl: './sidebar.scss',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  /** Learn, prepare, solve, build, play: the ways to use the site. */
  protected readonly links = [
    { url: '/', label: 'Roadmap', icon: 'lucideMap' },
    {
      url: '/interview',
      label: 'Interview',
      icon: 'lucideMessagesSquare',
      count: QUESTIONS.length,
    },
    { url: '/problems', label: 'Problems', icon: 'lucidePuzzle', count: PROBLEMS.length },
    { url: '/build', label: 'Build', icon: 'lucideHammer', count: BUILDS.length },
    { url: '/playground', label: 'Playground', icon: 'lucideCode' },
  ];
  protected readonly catalog = inject(Catalog);
  protected readonly progress = inject(ProgressStore);
  protected readonly topicNumber = topicNumber;
  protected readonly isLive = isLive;
  protected readonly liveTopicCount = this.catalog.topics.filter(isLive).length;
}
