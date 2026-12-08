import { Injectable, InjectionToken, inject } from '@angular/core';
import { Observable, Subject } from 'rxjs';

// The preview has no real server, so the demo API finishes each upload by itself after this delay.
// Tests set it to null and finish uploads with flushUpload().
export const UPLOAD_DEMO_DELAY_MS = new InjectionToken<number | null>('UPLOAD_DEMO_DELAY_MS', {
  providedIn: 'root',
  factory: () => 1500,
});

@Injectable({ providedIn: 'root' })
export class UploadApiService {
  private readonly pending = new Map<string, Subject<void>>();
  private readonly demoDelayMs = inject(UPLOAD_DEMO_DELAY_MS);

  public startUpload(fileId: string): Observable<void> {
    const subject = new Subject<void>();
    this.pending.set(fileId, subject);
    if (this.demoDelayMs !== null) {
      setTimeout(() => this.flushUpload(fileId), this.demoDelayMs * this.pending.size);
    }
    return subject.asObservable();
  }

  public flushUpload(fileId: string): void {
    const subject = this.pending.get(fileId);
    if (!subject) return;
    subject.next();
    subject.complete();
    this.pending.delete(fileId);
  }
}
