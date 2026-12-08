import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { LessonPreviewCardComponent } from './lesson-preview-card/lesson-preview-card.component';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      imports: [LessonPreviewCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    host = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('should create the app component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the page heading', () => {
    expect(host.querySelector('h1')?.textContent?.trim()).toBe('Input Binding Lab');
  });

  it('should keep the preview card standalone', () => {
    expect((LessonPreviewCardComponent as any).ɵcmp?.standalone).toBe(true);
  });

  it('should render two lesson preview cards', () => {
    expect(host.querySelectorAll('[data-testid="lesson-card"]').length).toBe(2);
  });

  it('should render the first lesson title from the parent input', () => {
    const cards = host.querySelectorAll<HTMLElement>('[data-testid="lesson-card"]');

    expect(cards[0]?.textContent).toContain('Standalone Basics');
  });

  it('should render the second lesson title from the second input object', () => {
    const cards = host.querySelectorAll<HTMLElement>('[data-testid="lesson-card"]');

    expect(cards[1]?.textContent).toContain('Template Inputs Practice');
  });

  it('should show each lesson duration and level inside its own card', () => {
    const cards = host.querySelectorAll<HTMLElement>('[data-testid="lesson-card"]');
    const secondCardText = cards[1]?.textContent?.replace('Template Inputs Practice', '') ?? '';

    expect(cards[0]?.textContent).toContain('12 min');
    expect(cards[0]?.textContent).toContain('Beginner');
    expect(secondCardText).toContain('27 min');
    expect(secondCardText).toContain('Practice');
  });

  it('should take duration and level from the lesson input', () => {
    const cardFixture = TestBed.createComponent(LessonPreviewCardComponent);

    cardFixture.componentRef.setInput('lesson', {
      title: 'Signals Deep Dive',
      format: 'Workshop',
      duration: '45 min',
      level: 'Advanced',
    });
    cardFixture.detectChanges();

    const text = (cardFixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('45 min');
    expect(text).toContain('Advanced');
  });
});
