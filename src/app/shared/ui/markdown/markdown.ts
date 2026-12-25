import { Component, input } from '@angular/core';
import { renderMarkdown, TopicTarget } from '@core/content/notes';
import { writeHtml } from '@shared/html/html';
import { isLive } from '@topics/catalog';
import { TOPICS } from '@topics/topic-registry';

/** Renders a markdown string (lesson notes). Styles come from the global .prose class. */
@Component({
  host: { class: 'prose' },
  selector: 'app-markdown',
  template: '',
})
export class Markdown {
  readonly content = input.required<string>();

  constructor() {
    writeHtml(() => renderMarkdown(this.content(), topicTarget));
  }
}

/** Topic 11 → its title and URL (a topic URL opens its first lesson). */
function topicTarget(number: number): TopicTarget | undefined {
  const topic = TOPICS[number - 1];
  return topic && { title: topic.title, url: isLive(topic) ? `/${topic.slug}` : null };
}
