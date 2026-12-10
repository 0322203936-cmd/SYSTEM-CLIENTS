import { HttpContext, HttpContextToken, HttpInterceptorFn } from '@angular/common/http';
import { signal } from '@angular/core';
import { finalize } from 'rxjs';

/**
 * Thin loading bar at the top (like desktop systems): counts the /api requests in flight.
 * Requests marked as background (automatic refreshes every few seconds) don't count, so the bar
 * doesn't blink while the user just looks at a screen.
 */
export const httpPending = signal(0);

const BACKGROUND = new HttpContextToken<boolean>(() => false);

/** context for a request that must not show the loading bar (timers, polling) */
export function backgroundRequest(): HttpContext {
  return new HttpContext().set(BACKGROUND, true);
}

export const httpActivityInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.context.get(BACKGROUND) || !req.url.startsWith('/api/')) return next(req);
  httpPending.update(n => n + 1);
  return next(req).pipe(finalize(() => httpPending.update(n => Math.max(0, n - 1))));
};
