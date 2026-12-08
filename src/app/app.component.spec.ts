import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { FeedStreamService } from './feed/feed-stream.service';
import { FeedFacadeService } from './feed/feed-facade.service';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [FeedStreamService, FeedFacadeService],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    host = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('should add a new event to the feed', () => {
    click('push-event');
    expect(getText('feed-event-evt-1')).toBe('New comment from Mia');
  });

  it('should keep older events and put the newest one first', () => {
    click('push-event');
    click('push-event');
    const cards = Array.from(host.querySelectorAll('[data-testid^="feed-event-"]'));
    expect(cards.map(card => card.getAttribute('data-testid'))).toEqual(['feed-event-evt-2', 'feed-event-evt-1']);
  });

  it('should move the connection status into reconnecting and back to connected', () => {
    click('disconnect');
    expect(getText('connection-status')).toBe('reconnecting');
    click('reconnect');
    expect(getText('connection-status')).toBe('connected');
  });

  it('should keep the feed while reconnecting', () => {
    click('push-event');
    click('disconnect');
    click('push-event');
    expect(getText('connection-status')).toBe('reconnecting');
    expect(query('feed-event-evt-1')).toBeTruthy();
    expect(query('feed-event-evt-2')).toBeTruthy();
  });

  function click(testId: string): void {
    const element = query(testId) as HTMLButtonElement | null;
    expect(element).toBeTruthy();
    element?.click();
    fixture.detectChanges();
  }

  function getText(testId: string): string {
    const element = query(testId);
    expect(element).toBeTruthy();
    return element?.textContent?.trim() ?? '';
  }

  function query(testId: string): HTMLElement | null {
    return host.querySelector(`[data-testid="${testId}"]`);
  }
});
