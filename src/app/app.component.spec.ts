import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppComponent], }).compileComponents();
    fixture = TestBed.createComponent(AppComponent);
    host = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('should open confirm only when rows are selected', () => {
    click('request-delete');
    expect(query('confirm-dialog')).toBeNull();
    click('toggle-row-1');
    click('request-delete');
    expect(query('confirm-dialog')).toBeTruthy();
  });

  it('should remove selected rows and expose an undo path', () => {
    click('toggle-row-1');
    click('toggle-row-2');
    click('request-delete');
    click('confirm-delete');
    fixture.detectChanges();
    expect(query('row-row-1')).toBeNull();
    expect(query('row-row-2')).toBeNull();
    expect(query('row-row-3')).toBeTruthy();
    expect(query('confirm-dialog')).toBeNull();
    expect(query('snackbar')?.textContent).toContain('Rows deleted. Undo is available.');
  });

  it('should close the dialog on cancel and keep the rows', () => {
    click('toggle-row-1');
    click('request-delete');
    click('cancel-delete');
    expect(query('confirm-dialog')).toBeNull();
    expect(query('row-row-1')).toBeTruthy();
    expect(query('snackbar')).toBeNull();
  });

  it('should restore the rows after undo', () => {
    click('toggle-row-1');
    click('request-delete');
    click('confirm-delete');
    click('undo-delete');
    fixture.detectChanges();
    expect(rowIds()).toEqual(['row-1', 'row-2', 'row-3']);
    expect(query('selected-row-1')?.textContent?.trim()).toBe('idle');
    expect(query('snackbar')).toBeNull();
  });

  it('should restore several rows at their old positions', () => {
    click('toggle-row-1');
    click('toggle-row-3');
    click('request-delete');
    click('confirm-delete');
    expect(rowIds()).toEqual(['row-2']);
    click('undo-delete');
    expect(rowIds()).toEqual(['row-1', 'row-2', 'row-3']);
    expect(query('selected-row-3')?.textContent?.trim()).toBe('idle');
  });

  function rowIds(): string[] {
    return Array.from(host.querySelectorAll('[data-testid^="row-"]')).map(row => (row.getAttribute('data-testid') ?? '').replace(/^row-/, ''));
  }

  function click(testId: string): void {
    const element = query(testId) as HTMLButtonElement | null;
    expect(element).toBeTruthy();
    element?.click();
    fixture.detectChanges();
  }

  function query(testId: string): HTMLElement | null {
    return host.querySelector(`[data-testid="${testId}"]`);
  }
});
