import { ComponentFixture, TestBed } from '@angular/core/testing';
import { readFileSync } from 'fs';
import { join } from 'path';
import { ɵIS_HYDRATION_DOM_REUSE_ENABLED as IS_HYDRATION_DOM_REUSE_ENABLED } from '@angular/core';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';

describe('Exercise 35.1 — SSR and hydration setup', () => {
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
  });

  it('should render the exercise title', () => {
    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('[data-testid="title"]')?.textContent).toContain(
      'SSR and Hydration Setup',
    );
  });

  it('should include setup guidance text', () => {
    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('[data-testid="lead"]')?.textContent).toContain('server-side rendering');
  });

  it('should register provideClientHydration in AppModule providers', () => {
    const collectTokens = (items: unknown[]): unknown[] =>
      items.flatMap((item: any) => {
        if (Array.isArray(item)) return collectTokens(item);
        if (item?.ɵproviders) return collectTokens(item.ɵproviders);
        return item?.provide ? [item.provide] : [];
      });

    const moduleProviders: unknown[] = (AppModule as any).__annotations__[0].providers ?? [];
    expect(collectTokens(moduleProviders)).toContain(IS_HYDRATION_DOM_REUSE_ENABLED);
  });

  it('should avoid direct window-based bootstrap hot-reload hack in main.ts', () => {
    const source = readSource('src/main.ts');
    const sourceWithoutComments = source
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/.*$/gm, '');

    expect(sourceWithoutComments).not.toContain("window['ngRef']");
  });

  function readSource(relativePath: string): string {
    return readFileSync(join(process.cwd(), relativePath), 'utf8');
  }
});
