import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { APP_LINKS } from '@core/app-links';

/** What this project is and how it is built. Written for recruiters and fellow developers. */
@Component({
  imports: [RouterLink],
  selector: 'app-about',
  styleUrl: './about.scss',
  templateUrl: './about.html',
})
export default class About {
  protected readonly links = APP_LINKS;

  protected readonly highlights = [
    {
      title: 'Every example runs in your browser',
      text: 'No "// Expected output" comments. Press Run and see what your own JavaScript engine prints, then edit the code and run it again.',
    },
    {
      title: 'Practice on every lesson',
      text: 'Predict the output, write the code, fix the bug or write a polyfill. Hidden tests check your code, hints unlock one at a time, and the solution stays hidden until you ask.',
    },
    {
      title: 'A sandbox, not eval',
      text: 'Your code runs in a fresh Web Worker (or a sandboxed iframe for DOM lessons), never on the page itself. An endless loop is stopped, not frozen.',
    },
    {
      title: 'Proven in three engines',
      text: 'On every push, CI runs every example and exercise in Chromium, Firefox and WebKit. When the engines disagree, the lesson says so.',
    },
    {
      title: 'Correct about what is new',
      text: 'Each lesson is tagged with the ECMAScript edition it needs, checked against TC39\u2019s list of finished proposals.',
    },
    {
      title: 'One registry drives everything',
      text: 'Routes, sidebar, search, previous/next links and the home map all come from one list of 52 topics, generated from the syllabus.',
    },
    {
      title: 'Static and fast',
      text: 'Every page is prerendered to HTML at build time and hosted as static files. The editor and the lab load only when you need them.',
    },
  ];
}
