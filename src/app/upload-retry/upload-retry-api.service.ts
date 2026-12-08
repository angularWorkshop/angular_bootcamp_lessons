import { Injectable, InjectionToken, inject } from '@angular/core';
import { Observable, Subject } from 'rxjs';

// The preview has no real server, so the demo API answers by itself after this delay.
// In the demo, the first attempt of each file fails and the next ones succeed, so Retry has something to do.
// Tests set it to null and answer with setOutcome() and flush().
export const UPLOAD_RETRY_DEMO_DELAY_MS = new InjectionToken<number | null>('UPLOAD_RETRY_DEMO_DELAY_MS', {
  providedIn: 'root',
  factory: () => 1500,
});

@Injectable({ providedIn: 'root' })
export class UploadRetryApiService {
  private readonly subjects = new Map<string, Subject<void>>();
  private readonly outcomes = new Map<string, 'success' | 'error'>();
  private readonly attempts = new Map<string, number>();
  private readonly demoDelayMs = inject(UPLOAD_RETRY_DEMO_DELAY_MS);

  public setOutcome(fileId: string, outcome: 'success' | 'error'): void {
    this.outcomes.set(fileId, outcome);
  }

  public start(fileId: string): Observable<void> {
    const subject = new Subject<void>();
    this.subjects.set(fileId, subject);
    if (this.demoDelayMs !== null) {
      const attempt = (this.attempts.get(fileId) ?? 0) + 1;
      this.attempts.set(fileId, attempt);
      this.setOutcome(fileId, attempt === 1 ? 'error' : 'success');
      setTimeout(() => {
        if (this.subjects.get(fileId) === subject) this.flush(fileId);
      }, this.demoDelayMs);
    }
    return subject.asObservable();
  }

  public flush(fileId: string): void {
    const subject = this.subjects.get(fileId);
    if (!subject) return;
    const outcome = this.outcomes.get(fileId) ?? 'success';
    this.outcomes.delete(fileId);
    this.subjects.delete(fileId);
    if (outcome === 'error') {
      subject.error(new Error('Upload failed'));
      return;
    }
    subject.next();
    subject.complete();
  }
}
