import { DeferBlockBehavior, DeferBlockState, TestBed } from '@angular/core/testing';
import { readFileSync } from 'fs';
import { join } from 'path';
import { AppComponent } from './app.component';

describe('Exercise 31.1 — @defer for heavy component', () => {
  const template = readFileSync(join(__dirname, 'app.component.html'), 'utf8');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      deferBlockBehavior: DeferBlockBehavior.Manual,
    }).compileComponents();
  });

  function query(root: HTMLElement, testId: string): HTMLElement | null {
    return root.querySelector(`[data-testid="${testId}"]`);
  }

  it('should use a @defer block triggered on viewport', () => {
    expect(template).toMatch(/@defer\s*\(\s*on\s+viewport\s*\)/);
  });

  it('should show the placeholder instead of the heavy table at start', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const deferBlocks = await fixture.getDeferBlocks();
    expect(deferBlocks.length).toBe(1);

    const root: HTMLElement = fixture.nativeElement;
    expect(query(root, 'title')).not.toBeNull();
    expect(query(root, 'placeholder')).not.toBeNull();
    expect(query(root, 'heavy-table')).toBeNull();
  });

  it('should show the loading block while the heavy table is loading', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const [deferBlock] = await fixture.getDeferBlocks();
    expect(deferBlock).toBeDefined();
    await deferBlock.render(DeferBlockState.Loading);

    const root: HTMLElement = fixture.nativeElement;
    expect(query(root, 'loading')).not.toBeNull();
    expect(query(root, 'heavy-table')).toBeNull();
  });

  it('should render the heavy table with its rows when the block completes', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const [deferBlock] = await fixture.getDeferBlocks();
    expect(deferBlock).toBeDefined();
    await deferBlock.render(DeferBlockState.Complete);

    const root: HTMLElement = fixture.nativeElement;
    const table = query(root, 'heavy-table');
    expect(table).not.toBeNull();
    expect(table!.querySelectorAll('tbody tr').length).toBe(3);
    expect(query(root, 'placeholder')).toBeNull();
    expect(query(root, 'loading')).toBeNull();
  });
});
