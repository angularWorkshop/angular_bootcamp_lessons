import { ActivatedRouteSnapshot, RouterStateSnapshot, convertToParamMap, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of } from 'rxjs';
import { DetailsPageComponent } from './details-page.component';
import { routes } from './app.routes';
import { LessonDataService } from './lesson-data.service';
import { lessonDetailsResolver } from './lesson-details.resolver';

describe('Exercise 33.1 — details resolver', () => {
  it('should resolve lesson details by id through LessonDataService', async () => {
    const getLessonById = jest.fn().mockReturnValue(of({ id: '42', title: 'Signals Deep Dive' }));

    TestBed.configureTestingModule({
      providers: [{ provide: LessonDataService, useValue: { getLessonById } }],
    });

    const route = {
      paramMap: convertToParamMap({ id: '42' }),
    } as ActivatedRouteSnapshot;

    const result = await firstValueFrom(
      TestBed.runInInjectionContext(() =>
        lessonDetailsResolver(route, {} as RouterStateSnapshot),
      ),
    );

    expect(getLessonById).toHaveBeenCalledWith('42');
    expect(result).toEqual({ id: '42', title: 'Signals Deep Dive' });
  });

  it('should connect resolver in details route config', () => {
    const detailsRoute = routes.find((route) => route.path === 'details/:id');

    expect(detailsRoute?.resolve?.['lesson']).toBe(lessonDetailsResolver);
  });

  it('should show resolved lesson data in details component', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: 'details/:id',
            component: DetailsPageComponent,
            resolve: { lesson: () => ({ id: '7', title: 'Resolved title' }) },
          },
        ]),
      ],
    });

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/details/7');
    harness.detectChanges();

    const root: HTMLElement = harness.routeNativeElement!;
    expect(root.querySelector('[data-testid="details-title"]')?.textContent?.trim()).toBe('Resolved title');
    expect(root.querySelector('[data-testid="details-id"]')?.textContent?.trim()).toBe('Route id: 7');
  });
});
