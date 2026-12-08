import { PLATFORM_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { readFileSync } from 'fs';
import { join } from 'path';
import { AppComponent } from './app.component';

describe('Exercise 35.2 — SSR-safe component', () => {
  let fixture: ComponentFixture<AppComponent>;

  async function setup(platformId = 'browser') {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [{ provide: PLATFORM_ID, useValue: platformId }],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  function text(testId: string): string {
    const host = fixture.nativeElement as HTMLElement;
    return host.querySelector(`[data-testid="${testId}"]`)?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  }

  function resizeWindow(width: number) {
    Object.defineProperty(window, 'innerWidth', { configurable: true, writable: true, value: width });
    window.dispatchEvent(new Event('resize'));
  }

  afterEach(() => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, writable: true, value: 1024 });
  });

  it('should render exercise title and viewport block', async () => {
    await setup();
    expect(text('title')).toContain('SSR-Safe Browser Integration');
    expect(text('viewport')).toContain('Viewport width');
  });

  it('should defer browser-only initialization via afterNextRender', () => {
    const source = readFileSync(join(process.cwd(), 'src/app/app.component.ts'), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/.*$/gm, '');

    expect(source).toMatch(/afterNextRender\s*\(/);
  });

  it('should show the window width and follow resize events in the browser', async () => {
    await setup();
    expect(text('viewport')).toContain('1024');

    resizeWindow(800);
    fixture.detectChanges();
    expect(text('viewport')).toContain('800');
  });

  it('should not touch window when rendered outside the browser', async () => {
    const addListener = jest.spyOn(window, 'addEventListener');
    await setup('server');

    expect(text('viewport')).toContain('unknown');
    expect(addListener.mock.calls.some(([type]) => type === 'resize')).toBe(false);
    addListener.mockRestore();
  });

  it('should stop listening to resize after the component is destroyed', async () => {
    await setup();
    const component = fixture.componentInstance;
    const eventsBeforeDestroy = component.resizeEvents();

    fixture.destroy();
    resizeWindow(640);

    expect(component.resizeEvents()).toBe(eventsBeforeDestroy);
    expect(component.viewportWidth()).not.toBe(640);
  });
});
