import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { ProgressStore } from '@core/progress/progress-store';
import { Catalog, isLive, topicNumber } from '@topics/catalog';
import { Logo } from '../logo/logo';

/** Topic navigation, generated from the registry: every part and topic, live ones as links. */
@Component({
  imports: [RouterLink, RouterLinkActive, NgIcon, Logo],
  selector: 'app-sidebar',
  styleUrl: './sidebar.scss',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  protected readonly catalog = inject(Catalog);
  protected readonly progress = inject(ProgressStore);
  protected readonly topicNumber = topicNumber;
  protected readonly isLive = isLive;
  protected readonly liveTopicCount = this.catalog.topics.filter(isLive).length;
}
