import { readFileSync } from 'fs';
import { join } from 'path';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    host = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('should create the app component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the entry flow heading', () => {
    expect(host.querySelector('h1')?.textContent?.trim()).toBe('Application Entry Flow');
  });

  it('should explain the bootstrap chain in the intro', () => {
    expect(host.textContent).toContain('Trace how Angular moves from main.ts to the first rendered component.');
  });

  it('should render three bootstrap stage cards', () => {
    expect(host.querySelectorAll('[data-testid^="entry-stage-"]').length).toBe(3);
  });

  it('should explain the main.ts entry stage', () => {
    const mainCard = host.querySelector('[data-testid="entry-stage-main"]');

    expect(mainCard?.textContent).toContain('main.ts');
    expect(mainCard?.textContent).toContain('bootstrapModule(AppModule)');
  });

  it('should explain the AppModule stage', () => {
    const moduleCard = host.querySelector('[data-testid="entry-stage-module"]');

    expect(moduleCard?.textContent).toContain('AppModule');
    expect(moduleCard?.textContent).toContain('bootstrap component');
  });

  it('should show the final AppComponent render stage', () => {
    const renderCard = host.querySelector('[data-testid="entry-stage-render"]');

    expect(renderCard?.querySelector('h2')?.textContent?.trim()).toBe('AppComponent');
  });

  it('should explain that AppComponent renders inside app-root', () => {
    const renderCard = host.querySelector('[data-testid="entry-stage-render"]');

    expect(renderCard?.querySelector('p')?.textContent).toContain('app-root');
    expect(renderCard?.querySelector('p')?.textContent).toContain('first visible screen');
  });

  it('should keep main.ts bootstrapping AppModule', () => {
    const mainTs = readFileSync(join(process.cwd(), 'src/main.ts'), 'utf8');

    expect(mainTs).toMatch(/bootstrapModule\(\s*AppModule\s*\)/);
  });

  it('should keep AppModule as the root module class', () => {
    const bootstrap = (AppModule as any).ɵmod?.bootstrap ?? [];
    const bootstrapTypes = (typeof bootstrap === 'function' ? bootstrap() : bootstrap) as unknown[];

    expect(bootstrapTypes).toContain(AppComponent);
  });
});
