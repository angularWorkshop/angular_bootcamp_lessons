import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FeedStreamService {
  public readonly events$ = new Subject<{ id: string; text: string }>();
  public readonly connection$ = new Subject<'connected' | 'reconnecting' | 'offline'>();
  private nextId = 1;

  public pushEvent(text: string): void {
    this.events$.next({ id: `evt-${this.nextId++}`, text });
  }

  public disconnect(): void {
    this.connection$.next('reconnecting');
  }

  public reconnect(): void {
    this.connection$.next('connected');
  }
}
