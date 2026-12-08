import { DeferBlockBehavior, DeferBlockState, TestBed, fakeAsync, flush, tick } from '@angular/core/testing';
import { readFileSync } from 'fs';
import { join } from 'path';
import { AppComponent } from './app.component';

describe('Exercise 31.2 — @defer with multiple triggers', () => {
  const template = readFileSync(join(__dirname, 'app.component.html'), 'utf8');

  function setup(behavior: DeferBlockBehavior) {
    TestBed.configureTestingModule({
      imports: [AppComponent],
      deferBlockBehavior: behavior,
    });
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    return fixture;
  }

  function query(root: HTMLElement, testId: string): HTMLElement | null {
    return root.querySelector(`[data-testid="${testId}"]`);
  }

  function button(root: HTMLElement, text: string): HTMLButtonElement {
    const found = Array.from(root.querySelectorAll('button')).find(b => b.textContent?.includes(text));
    expect(found).toBeDefined();
    return found as HTMLButtonElement;
  }

  it('should declare the triggers: interaction with prefetch on idle, timer(3s) and when isReady()', () => {
    expect(template).toMatch(/@defer\s*\(\s*on\s+interaction\s*\(\s*interactionTrigger\s*\)\s*;\s*prefetch\s+on\s+idle\s*\)/);
    expect(template).toMatch(/@defer\s*\(\s*on\s+timer\s*\(\s*3s\s*\)\s*\)/);
    expect(template).toMatch(/@defer\s*\(\s*when\s+isReady\(\)\s*\)/);
  });

  it('should show the interaction block only after the trigger button is clicked', fakeAsync(() => {
    const fixture = setup(DeferBlockBehavior.Playthrough);
    const root: HTMLElement = fixture.nativeElement;
    flush();
    fixture.detectChanges();
    expect(query(root, 'interaction-block')).toBeNull();

    button(root, 'Open Interaction Block').click();
    flush();
    fixture.detectChanges();
    expect(query(root, 'interaction-block')).not.toBeNull();
  }));

  it('should show the timer block after 3 seconds', fakeAsync(() => {
    const fixture = setup(DeferBlockBehavior.Playthrough);
    const root: HTMLElement = fixture.nativeElement;

    tick(2500);
    fixture.detectChanges();
    expect(query(root, 'timer-block')).toBeNull();

    tick(600);
    flush();
    fixture.detectChanges();
    expect(query(root, 'timer-block')).not.toBeNull();
  }));

  it('should show the when block after Enable Condition is clicked', fakeAsync(() => {
    const fixture = setup(DeferBlockBehavior.Playthrough);
    const root: HTMLElement = fixture.nativeElement;
    flush();
    fixture.detectChanges();
    expect(query(root, 'when-block')).toBeNull();

    button(root, 'Enable Condition').click();
    fixture.detectChanges();
    flush();
    fixture.detectChanges();
    expect(query(root, 'when-block')).not.toBeNull();
  }));

  it('should give each of the three deferred blocks an @error block', async () => {
    const fixture = setup(DeferBlockBehavior.Manual);
    const deferBlocks = await fixture.getDeferBlocks();
    expect(deferBlocks.length).toBe(3);

    for (const deferBlock of deferBlocks) {
      // render() rejects when the block has no @error section
      await deferBlock.render(DeferBlockState.Error);
    }
  });
});
