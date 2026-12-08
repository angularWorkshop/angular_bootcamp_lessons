import { PLATFORM_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { readFileSync } from 'fs';
import { join } from 'path';
import { AppComponent } from './app.component';

describe('Exercise 34.2 — afterNextRender for DOM integration', () => {
  let fixture: ComponentFixture<AppComponent>;

  async function setup(platformId = 'browser') {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [{ provide: PLATFORM_ID, useValue: platformId }],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
  }

  function chartHost(): HTMLElement {
    return (fixture.nativeElement as HTMLElement).querySelector('[data-testid="chart-host"]') as HTMLElement;
  }

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should render chart host container', async () => {
    await setup();
    expect(chartHost()).toBeTruthy();
  });

  it('should initialize chart in afterNextRender callback', () => {
    const source = readFileSync(join(process.cwd(), 'src/app/app.component.ts'), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/.*$/gm, '');
    expect(source).toMatch(/afterNextRender\s*\(/);
  });

  it('should create the chart with the width of the host element', async () => {
    jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(480);
    await setup();

    expect(chartHost().getAttribute('data-chart-ready')).toBe('true');
    expect(chartHost().getAttribute('data-chart-width')).toBe('480');
  });

  it('should not touch the DOM when rendered outside the browser', async () => {
    await setup('server');

    expect(chartHost().getAttribute('data-chart-ready')).toBeNull();
  });

  it('should destroy the chart when the component is destroyed', async () => {
    await setup();
    const host = chartHost();
    expect(host.getAttribute('data-chart-ready')).toBe('true');

    fixture.destroy();

    expect(host.getAttribute('data-chart-ready')).toBeNull();
  });
});
