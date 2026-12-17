import { HttpHandler, HttpRequest, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { AlertMessageService } from '@core/services/alert-message.service';
import { AuthService } from '@core/services/auth.service';
import { LoaderService } from '@core/services/loader.service';
import { MyAppConfig } from 'src/app/app.config';
import { AuthInterceptor } from './auth.interceptor';

describe('AuthInterceptor mock authentication', () => {
  let auth: jasmine.SpyObj<AuthService>;
  let handler: jasmine.SpyObj<HttpHandler>;
  let interceptor: AuthInterceptor;
  let originalMockServer: boolean;

  beforeEach(() => {
    originalMockServer = MyAppConfig.useMockServer;
    MyAppConfig.useMockServer = false;
    auth = jasmine.createSpyObj<AuthService>('AuthService', ['getToken', 'isMockAuthenticationEnabled']);
    auth.getToken.and.returnValue('real-token');
    handler = jasmine.createSpyObj<HttpHandler>('HttpHandler', ['handle']);
    handler.handle.and.returnValue(of(new HttpResponse({ status: 200 })));
    interceptor = new AuthInterceptor(
      auth,
      jasmine.createSpyObj<LoaderService>('LoaderService', ['show', 'hide']),
      jasmine.createSpyObj<AlertMessageService>('AlertMessageService', ['setAlert'])
    );
  });

  afterEach(() => { MyAppConfig.useMockServer = originalMockServer; });

  it('does not send a stored real token in mock mode', () => {
    auth.isMockAuthenticationEnabled.and.returnValue(true);
    interceptor.intercept(new HttpRequest('GET', '/test'), handler).subscribe();
    expect(handler.handle.calls.mostRecent().args[0].headers.has('Authorization')).toBeFalse();
  });

  it('continues sending the token when mock mode is disabled', () => {
    auth.isMockAuthenticationEnabled.and.returnValue(false);
    interceptor.intercept(new HttpRequest('GET', '/test'), handler).subscribe();
    expect(handler.handle.calls.mostRecent().args[0].headers.get('Authorization')).toBe('real-token');
  });
});
