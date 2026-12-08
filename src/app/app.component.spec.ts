import { HttpClient } from '@angular/common/http';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AppModule } from './app.module';
import { authInterceptor } from './auth.interceptor';
import { AuthTokenService } from './auth-token.service';

describe('Exercise 32.1 — auth interceptor', () => {
  let http: HttpClient;
  let httpTesting: HttpTestingController;

  function setup(providers: unknown[]) {
    TestBed.configureTestingModule({
      providers: [...(providers as any[]), provideHttpClientTesting()],
    });

    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
  }

  function setupWithToken(token: string) {
    setup([
      { provide: AuthTokenService, useValue: { getToken: () => token } },
      provideHttpClient(withInterceptors([authInterceptor])),
    ]);
  }

  beforeEach(() => {
    httpTesting = undefined as unknown as HttpTestingController;
  });

  afterEach(() => {
    httpTesting?.verify();
  });

  it('should append Authorization header with bearer token', () => {
    setup([AuthTokenService, provideHttpClient(withInterceptors([authInterceptor]))]);
    http.get('/api/profile').subscribe();

    const request = httpTesting.expectOne('/api/profile');
    expect(request.request.headers.get('Authorization')).toBe('Bearer lesson-token');
    request.flush({ ok: true });
  });

  it('should keep existing headers while adding Authorization', () => {
    setup([AuthTokenService, provideHttpClient(withInterceptors([authInterceptor]))]);
    http.get('/api/reports', { headers: { 'X-Trace': 'trace-1' } }).subscribe();

    const request = httpTesting.expectOne('/api/reports');
    expect(request.request.headers.get('X-Trace')).toBe('trace-1');
    expect(request.request.headers.get('Authorization')).toBe('Bearer lesson-token');
    request.flush({ ok: true });
  });

  it('should take the token from AuthTokenService', () => {
    setupWithToken('another-token');
    http.get('/api/profile').subscribe();

    const request = httpTesting.expectOne('/api/profile');
    expect(request.request.headers.get('Authorization')).toBe('Bearer another-token');
    request.flush({ ok: true });
  });

  it('should send the request unchanged when there is no token', () => {
    setupWithToken('');
    http.get('/api/profile').subscribe();

    const request = httpTesting.expectOne('/api/profile');
    expect(request.request.headers.has('Authorization')).toBe(false);
    request.flush({ ok: true });
  });

  it('should wire the interceptor into HttpClient through AppModule providers', () => {
    const moduleProviders: unknown[] = (AppModule as any).__annotations__[0].providers ?? [];
    setup([AuthTokenService, ...moduleProviders]);
    http.get('/api/profile').subscribe();

    const request = httpTesting.expectOne('/api/profile');
    expect(request.request.headers.get('Authorization')).toBe('Bearer lesson-token');
    request.flush({ ok: true });
  });
});
