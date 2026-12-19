import { ViewportScroller } from '@angular/common';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import {
  provideRouter,
  TitleStrategy,
  withComponentInputBinding,
  withInMemoryScrolling,
} from '@angular/router';
import { provideIcons } from '@ng-icons/core';
import { APP_ICONS } from '@core/icons';
import { PageTitle } from '@core/seo/page-title';
import { routes } from './app.routes';

// Angular 22 defaults: zoneless change detection, OnPush components.
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      // 'enabled': new pages start at the top, and Back/Forward restore the old scroll position
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    ),
    provideClientHydration(),
    provideIcons(APP_ICONS),
    { provide: TitleStrategy, useClass: PageTitle },
    // Anchor links (#letter-S) stop below the sticky top bar, not under it
    provideAppInitializer(() => inject(ViewportScroller).setOffset(belowTopbar)),
  ],
};

// Angular scrolls to anchors with window.scrollTo, which ignores CSS scroll-margin
function belowTopbar(): [number, number] {
  const topbar = document.querySelector('app-topbar');
  return [0, (topbar?.getBoundingClientRect().height ?? 0) + 16];
}
