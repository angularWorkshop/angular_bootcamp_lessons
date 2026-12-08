import { TestBed } from '@angular/core/testing';
import { PreloadingStrategy, RouterModule } from '@angular/router';
import { of } from 'rxjs';
import { AppModule } from './app.module';
import { routes } from './app.routes';
import { SelectivePreloadingStrategy } from './selective-preloading.strategy';

describe('Exercise 30.2 — Preloading strategy', () => {
  it('should mark analytics route for preloading', () => {
    const analyticsRoute = routes.find(route => route.path === 'analytics');
    expect(analyticsRoute?.data?.['preload']).toBe(true);
  });

  it('should keep settings route out of preloading', () => {
    const settingsRoute = routes.find(route => route.path === 'settings');
    expect(settingsRoute?.data?.['preload']).toBe(false);
  });

  it('should preload route when preload flag is true', () => {
    const strategy = new SelectivePreloadingStrategy();
    const load = jest.fn(() => of('loaded'));

    let result: unknown = null;
    strategy.preload({ data: { preload: true } }, load).subscribe(value => {
      result = value;
    });

    expect(load).toHaveBeenCalledTimes(1);
    expect(result).toBe('loaded');
  });

  it('should skip preload when preload flag is false', () => {
    const strategy = new SelectivePreloadingStrategy();
    const load = jest.fn(() => of('loaded'));

    let result: unknown = 'initial';
    strategy.preload({ data: { preload: false } }, load).subscribe(value => {
      result = value;
    });

    expect(load).not.toHaveBeenCalled();
    expect(result).toBeNull();
  });

  it('should configure router with SelectivePreloadingStrategy', () => {
    const moduleImports: unknown[] = (AppModule as any).__annotations__[0].imports.flat(Infinity);
    const routerImport = moduleImports.find(item => (item as any)?.ngModule === RouterModule);
    expect(routerImport).toBeDefined();

    TestBed.configureTestingModule({ imports: [routerImport as any] });

    expect(TestBed.inject(PreloadingStrategy)).toBeInstanceOf(SelectivePreloadingStrategy);
  });
});
