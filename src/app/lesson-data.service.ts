import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';

export type LessonCard = {
  id: string;
  title: string;
};

@Injectable({ providedIn: 'root' })
export class LessonDataService {
  private readonly knownIds = ['7', '8'];

  getLessonById(id: string): Observable<LessonCard> {
    if (!this.knownIds.includes(id)) {
      return throwError(() => ({ status: 404, message: `Lesson ${id} not found` }));
    }

    return of({ id, title: `Lesson ${id}` });
  }
}
