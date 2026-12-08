import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, convertToParamMap, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { lessonRedirectResolver } from './lesson-redirect.resolver';
import { LessonCard, LessonDataService } from './lesson-data.service';

describe('Exercise 33.2 — resolver error redirect', () => {
  it('should resolve lesson data on successful service response', (done) => {
    const navigate = jest.fn();
    const getLessonById = jest.fn().mockReturnValue(of({ id: '7', title: 'Routing Deep Dive' }));

    TestBed.configureTestingModule({
      providers: [
        { provide: Router, useValue: { navigate } },
        { provide: LessonDataService, useValue: { getLessonById } },
      ],
    });

    const route = { paramMap: convertToParamMap({ id: '7' }) } as ActivatedRouteSnapshot;

    TestBed.runInInjectionContext(() =>
      lessonRedirectResolver(route, {} as RouterStateSnapshot),
    ).subscribe((value: LessonCard) => {
      expect(getLessonById).toHaveBeenCalledWith('7');
      expect(value).toEqual({ id: '7', title: 'Routing Deep Dive' });
      expect(navigate).not.toHaveBeenCalled();
      done();
    });
  });

  it('should redirect to /error and complete without emission on failure', (done) => {
    const navigate = jest.fn().mockResolvedValue(true);
    const getLessonById = jest.fn().mockReturnValue(
      throwError(() => ({ status: 404, message: 'Missing lesson' })),
    );

    TestBed.configureTestingModule({
      providers: [
        { provide: Router, useValue: { navigate } },
        { provide: LessonDataService, useValue: { getLessonById } },
      ],
    });

    const route = { paramMap: convertToParamMap({ id: '404' }) } as ActivatedRouteSnapshot;
    const result$ = TestBed.runInInjectionContext(
      () => lessonRedirectResolver(route, {} as RouterStateSnapshot),
    ) as Observable<LessonCard>;

    const nextSpy = jest.fn();
    result$.subscribe({
      next: nextSpy,
      complete: () => {
        expect(navigate).toHaveBeenCalledWith(['/error']);
        expect(nextSpy).not.toHaveBeenCalled();
        done();
      },
    });
  });

  it('should show the error page when opening a lesson that fails to load', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        {
          provide: LessonDataService,
          useValue: { getLessonById: () => throwError(() => ({ status: 404, message: 'Missing lesson' })) },
        },
      ],
    });

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/details/404').catch(() => undefined);
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(TestBed.inject(Router).url).toBe('/error');
    expect(harness.routeNativeElement?.querySelector('[data-testid="error-page"]')).not.toBeNull();
  });
});
