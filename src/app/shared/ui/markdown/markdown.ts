import { Component, computed, input } from '@angular/core';
import { renderMarkdown, TopicTarget } from '@core/content/notes';
import { isLive } from '@topics/catalog';
import { TOPICS } from '@topics/topic-registry';

/** Renders a markdown string (lesson notes). Styles come from the global .prose class. */
@Component({
  host: { class: 'prose', '[innerHTML]': 'html()' },
  selector: 'app-markdown',
  template: '',
})
export class Markdown {
  readonly content = input.required<string>();

  protected readonly html = computed(() => renderMarkdown(this.content(), topicTarget));
}

/** Topic 11 → its title and URL (a topic URL opens its first lesson). */
function topicTarget(number: number): TopicTarget | undefined {
  const topic = TOPICS[number - 1];
  return topic && { title: topic.title, url: isLive(topic) ? `/${topic.slug}` : null };
}
