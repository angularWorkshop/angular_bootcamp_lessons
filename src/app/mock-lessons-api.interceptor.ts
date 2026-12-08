import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, delay, of, switchMap, throwError, timer } from 'rxjs';
import { LessonApiResponse } from './lesson-api.models';

// Preview only: there is no real /api/lessons server in StackBlitz.
// Every third request fails, so the error state can be seen in the preview too.
@Injectable()
export class MockLessonsApiInterceptor implements HttpInterceptor {
  private requestCount = 0;

  private readonly response: LessonApiResponse = {
    items: [
      { id: 1, title: 'Angular HttpClient', level: 'Intermediate', durationMinutes: 35, published: true },
      { id: 2, title: 'Error Handling Basics', level: 'Beginner', durationMinutes: 20, published: false },
      { id: 3, title: 'Typed API Responses', level: 'Advanced', durationMinutes: 28, published: true },
    ],
    total: 3,
  };

  public intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (request.method !== 'GET' || !request.url.endsWith('/api/lessons')) {
      return next.handle(request);
    }

    this.requestCount += 1;

    if (this.requestCount % 3 === 0) {
      return timer(700).pipe(
        switchMap(() =>
          throwError(() => new HttpErrorResponse({ status: 503, statusText: 'Service Unavailable', url: request.url })),
        ),
      );
    }

    return of(new HttpResponse({ status: 200, body: this.response })).pipe(delay(700));
  }
}
