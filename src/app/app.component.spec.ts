import { TestBed, ComponentFixture } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { CommonModule } from '@angular/common';
import { isSignal } from '@angular/core';

function tryImport(paths: string[]): any {
  for (const p of paths) {
    try { return require(p); } catch {}
  }
  return null;
}

let UserCardComponent: any;

beforeAll(() => {
  const mod = tryImport(['./user-card.component']);
  UserCardComponent = mod?.UserCardComponent;
});

function getText(el: HTMLElement, testId: string): string {
  const target = el.querySelector(`[data-testid="${testId}"]`);
  return target ? target.textContent!.trim() : '';
}

function getAll(el: HTMLElement, testId: string): HTMLElement[] {
  return Array.from(el.querySelectorAll(`[data-testid="${testId}"]`));
}

function click(fixture: ComponentFixture<any>, testId: string): void {
  const el = fixture.nativeElement.querySelector(`[data-testid="${testId}"]`);
  el?.click();
  fixture.detectChanges();
}

describe('Exercise 27.1 — Signal Inputs', () => {
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    const imports: any[] = [CommonModule];
    if (UserCardComponent) imports.push(UserCardComponent);

    await TestBed.configureTestingModule({
      imports,
      declarations: [AppComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
  });

  it('should create the app component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the title "Team Members"', () => {
    expect(getText(fixture.nativeElement, 'title')).toBe('Team Members');
  });

  // --- UserCardComponent must exist and be standalone ---

  it('UserCardComponent should exist', () => {
    expect(UserCardComponent).toBeTruthy();
  });

  it('UserCardComponent should be standalone', () => {
    const annotations = (UserCardComponent as any)?.__annotations__
      ?? (UserCardComponent as any)?.ɵcmp;
    expect(annotations?.standalone !== false).toBe(true);
  });

  // --- Signal inputs check ---

  function createCard(user: any): ComponentFixture<any> {
    const card = TestBed.createComponent(UserCardComponent);
    card.componentRef.setInput('user', user);
    card.detectChanges();
    return card;
  }

  const dmitry = { id: 9, firstName: 'dmitry', lastName: 'orlov', email: 'dmitry@example.com', role: 'editor' };

  it('UserCardComponent should declare "user" as a signal input', () => {
    expect(UserCardComponent?.ɵcmp?.inputs?.user).toBeTruthy();
    const card = createCard(dmitry);
    expect(isSignal(card.componentInstance.user)).toBe(true);
    expect(card.componentInstance.user()).toEqual(dmitry);
  });

  it('UserCardComponent should declare "showEmail" as a signal input, true by default', () => {
    expect(UserCardComponent?.ɵcmp?.inputs?.showEmail).toBeTruthy();
    const card = createCard(dmitry);
    expect(isSignal(card.componentInstance.showEmail)).toBe(true);
    expect(card.componentInstance.showEmail()).toBe(true);
    expect(getText(card.nativeElement, 'email')).toBe('dmitry@example.com');
    card.componentRef.setInput('showEmail', false);
    card.detectChanges();
    expect(card.nativeElement.querySelector('[data-testid="email"]')).toBeNull();
  });

  it('fullName, initials and roleLabel should be computed from the user input', () => {
    const card = createCard(dmitry);
    const cmp = card.componentInstance;
    expect(isSignal(cmp.fullName)).toBe(true);
    expect(isSignal(cmp.initials)).toBe(true);
    expect(isSignal(cmp.roleLabel)).toBe(true);
    expect(cmp.fullName()).toBe('dmitry orlov');
    expect(cmp.initials()).toBe('DO');
    expect(cmp.roleLabel()).toBe('Editor');
  });

  // --- Rendered cards ---

  it('should render 3 user cards', () => {
    const cards = getAll(fixture.nativeElement, 'user-card');
    expect(cards.length).toBe(3);
  });

  it('should display full names in cards', () => {
    const cards = getAll(fixture.nativeElement, 'user-card');
    const names = cards.map(card => getText(card, 'full-name'));
    expect(names).toEqual(['Anna Petrova', 'Boris Ivanov', 'Clara Sidorova']);
  });

  it('should display initials in cards', () => {
    const cards = getAll(fixture.nativeElement, 'user-card');
    const initials = cards.map(card => getText(card, 'initials'));
    expect(initials).toEqual(['AP', 'BI', 'CS']);
  });

  it('should display role labels', () => {
    const cards = getAll(fixture.nativeElement, 'user-card');
    const roles = cards.map(card => getText(card, 'role-label'));
    expect(roles).toEqual(['Admin', 'Editor', 'Viewer']);
  });

  it('should display emails when showEmail is true', () => {
    const cards = getAll(fixture.nativeElement, 'user-card');
    const emails = cards.map(card => getText(card, 'email'));
    expect(emails).toEqual(['anna@example.com', 'boris@example.com', 'clara@example.com']);
  });

  it('should hide emails when toggle is clicked', () => {
    click(fixture, 'toggle-emails');
    const emailEls = fixture.nativeElement.querySelectorAll('[data-testid="email"]');
    expect(emailEls.length).toBe(0);
  });

  it('should show emails again after toggling twice', () => {
    click(fixture, 'toggle-emails');
    click(fixture, 'toggle-emails');
    const cards = getAll(fixture.nativeElement, 'user-card');
    const emails = cards.map(card => getText(card, 'email'));
    expect(emails).toEqual(['anna@example.com', 'boris@example.com', 'clara@example.com']);
  });

  it('should update the card when a new user is passed in', () => {
    const card = createCard(dmitry);
    card.componentRef.setInput('user', { ...dmitry, firstName: 'Elena', lastName: 'Kim', role: 'admin' });
    card.detectChanges();
    expect(getText(card.nativeElement, 'full-name')).toBe('Elena Kim');
    expect(getText(card.nativeElement, 'initials')).toBe('EK');
    expect(getText(card.nativeElement, 'role-label')).toBe('Admin');
  });
});
