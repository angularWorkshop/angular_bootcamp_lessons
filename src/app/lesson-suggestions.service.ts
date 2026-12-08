import { Injectable } from '@angular/core';
import { Observable, delay, of, switchMap, throwError, timer } from 'rxjs';
import { LessonSuggestion } from './lesson-suggestions.models';

@Injectable({
  providedIn: 'root',
})
export class LessonSuggestionsService {
  private readonly suggestions: LessonSuggestion[] = [
    { id: 1, title: 'CatchError in Practice', format: 'Guide', durationMinutes: 14 },
    { id: 2, title: 'Fallback UI Workshop', format: 'Workshop', durationMinutes: 32 },
  ];

  private failNextRequest = false;

  public getSuggestions(): Observable<LessonSuggestion[]> {
    if (this.failNextRequest) {
      this.failNextRequest = false;
      return timer(700).pipe(switchMap(() => throwError(() => new Error('Suggestions API is unavailable'))));
    }

    return of(this.suggestions).pipe(delay(700));
  }

  public simulateNextFailure(): void {
    this.failNextRequest = true;
  }
}
