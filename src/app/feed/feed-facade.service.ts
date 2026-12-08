import { Injectable, signal } from '@angular/core';
import { FeedStreamService } from './feed-stream.service';
import { FeedEvent } from './feed.models';

@Injectable({ providedIn: 'root' })
export class FeedFacadeService {
  public readonly connectionStatus = signal<'connected' | 'reconnecting' | 'offline'>('connected');
  public readonly events = signal<FeedEvent[]>([]);

  public constructor(private readonly stream: FeedStreamService) {}

  public connect(): void {
    // TODO: subscribe to the feed events and to the connection status, and write them into the signals.
  }
}
