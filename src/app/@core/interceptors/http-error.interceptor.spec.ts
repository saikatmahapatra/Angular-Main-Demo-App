import { HttpErrorResponse, HttpHandler, HttpRequest } from '@angular/common/http';
import { Router } from '@angular/router';
import { throwError } from 'rxjs';
import { AlertMessageService } from '@core/services/alert-message.service';
import { AuthService } from '@core/services/auth.service';
import { HttpErrorInterceptor } from './http-error.interceptor';

describe('HttpErrorInterceptor mock authentication', () => {
  let auth: jasmine.SpyObj<AuthService>;
  let handler: jasmine.SpyObj<HttpHandler>;
  let interceptor: HttpErrorInterceptor;

  beforeEach(() => {
    auth = jasmine.createSpyObj<AuthService>('AuthService', ['isMockAuthenticationEnabled', 'clearStorageData']);
    handler = jasmine.createSpyObj<HttpHandler>('HttpHandler', ['handle']);
    interceptor = new HttpErrorInterceptor(
      auth,
      jasmine.createSpyObj<Router>('Router', ['navigate'], { url: '/dashboard' }),
      jasmine.createSpyObj<AlertMessageService>('AlertMessageService', ['setAlert'])
    );
  });

  for (const status of [401, 403]) {
    it(`propagates API ${status} without clearing the session in mock mode`, () => {
      auth.isMockAuthenticationEnabled.and.returnValue(true);
      handler.handle.and.returnValue(throwError(() => new HttpErrorResponse({ status })));
      const onError = jasmine.createSpy('error');

      interceptor.intercept(new HttpRequest('GET', '/test'), handler).subscribe({ error: onError });

      expect(onError).toHaveBeenCalled();
      expect(auth.clearStorageData).not.toHaveBeenCalled();
    });
  }

  it('preserves normal 403 logout handling when mock mode is disabled', () => {
    auth.isMockAuthenticationEnabled.and.returnValue(false);
    handler.handle.and.returnValue(throwError(() => new HttpErrorResponse({ status: 403 })));

    interceptor.intercept(new HttpRequest('GET', '/test'), handler).subscribe();

    expect(auth.clearStorageData).toHaveBeenCalled();
  });
});
