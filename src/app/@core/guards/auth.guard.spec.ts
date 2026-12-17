import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { of } from 'rxjs';
import { AlertMessageService } from '@core/services/alert-message.service';
import { AuthService } from '@core/services/auth.service';
import { AdminGuard } from './admin.guard';
import { AuthGuard } from './auth.guard';

describe('Development mock guards', () => {
  let auth: jasmine.SpyObj<AuthService>;
  let router: jasmine.SpyObj<Router>;
  let alerts: jasmine.SpyObj<AlertMessageService>;
  const route = {} as ActivatedRouteSnapshot;
  const state = { url: '/project/manage-project' } as RouterStateSnapshot;

  beforeEach(() => {
    auth = jasmine.createSpyObj<AuthService>('AuthService', [
      'isMockAuthenticationEnabled', 'isTokenExpired', 'isLoggedIn', 'validateToken',
      'validateRolePermissions', 'clearStorageData'
    ]);
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    alerts = jasmine.createSpyObj<AlertMessageService>('AlertMessageService', ['setAlert']);
  });

  it('allows protected and admin routes without backend validation in mock mode', () => {
    auth.isMockAuthenticationEnabled.and.returnValue(true);

    expect(new AuthGuard(router, auth, alerts).canActivateChild(route, state)).toBeTrue();
    expect(new AdminGuard(router, auth).canActivate(route, state)).toBeTrue();
    expect(auth.validateToken).not.toHaveBeenCalled();
    expect(auth.validateRolePermissions).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('still redirects unauthenticated users when mock mode is disabled', () => {
    auth.isMockAuthenticationEnabled.and.returnValue(false);
    auth.isTokenExpired.and.returnValue(false);
    auth.isLoggedIn.and.returnValue(false);
    auth.validateToken.and.returnValue(of({}));

    expect(new AuthGuard(router, auth, alerts).canActivateChild(route, state)).toBeFalse();
    expect(auth.validateToken).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/auth/login'], {
      queryParams: { returnUrl: state.url }
    });
  });

  it('still allows authenticated users when mock mode is disabled', () => {
    auth.isMockAuthenticationEnabled.and.returnValue(false);
    auth.isTokenExpired.and.returnValue(false);
    auth.isLoggedIn.and.returnValue(true);
    auth.validateToken.and.returnValue(of({}));

    expect(new AuthGuard(router, auth, alerts).canActivateChild(route, state)).toBeTrue();
    expect(auth.validateToken).toHaveBeenCalled();
  });
});
