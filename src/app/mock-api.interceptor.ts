import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { delay, of } from 'rxjs';
import { LessonFeedItem } from './lesson-feed.service';

// The preview has no real backend, so the app answers GET /api/lesson-feed itself.
// Tests do not use this file: they replace the HTTP response on their own.
const MOCK_LESSONS: LessonFeedItem[] = [
  { id: 1, title: 'Signals foundations', level: 'core' },
  { id: 2, title: 'RxJS cancellation', level: 'advanced' },
  { id: 3, title: 'Zone.js change detection', level: 'legacy' },
];

export const mockApiInterceptor: HttpInterceptorFn = (request, next) => {
  if (request.method === 'GET' && request.url === '/api/lesson-feed') {
    return of(new HttpResponse({ status: 200, body: MOCK_LESSONS })).pipe(delay(800));
  }

  return next(request);
};
