import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { UntypedFormBuilder } from '@angular/forms';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { HttpBackend, HttpResponse } from '@angular/common/http';
import { AlertMessageService } from '@core/services/alert-message.service';
import { AuthService } from '@core/services/auth.service';
import { CommonService } from '@core/services/common.service';
import { FormValidationService } from '@core/services/form-validation.service';
import { LoginFormComponent } from './login-form.component';
import { TwoFactorAuthComponent } from './two-factor-auth/two-factor-auth.component';

describe('Authentication redirects', () => {
  let authService: jasmine.SpyObj<AuthService>;
  let router: { url: string; navigateByUrl: jasmine.Spy };
  let route: { snapshot: { queryParamMap: ReturnType<typeof convertToParamMap> } };
  let httpBackend: jasmine.SpyObj<HttpBackend>;

  beforeEach(async () => {
    authService = jasmine.createSpyObj<AuthService>('AuthService', [
      'isLoggedIn', 'authenticate', 'logoutSessionToken', 'clearStorageData'
    ]);
    authService.isLoggedIn.and.returnValue(false);
    authService.authenticate.and.returnValue(of({}));
    authService.logoutSessionToken.and.returnValue(of({}));
    router = { url: '/auth/login', navigateByUrl: jasmine.createSpy('navigateByUrl') };
    route = { snapshot: { queryParamMap: convertToParamMap({}) } };
    httpBackend = jasmine.createSpyObj<HttpBackend>('HttpBackend', ['handle']);

    await TestBed.configureTestingModule({
      declarations: [LoginFormComponent, TwoFactorAuthComponent],
      providers: [
        UntypedFormBuilder,
        { provide: HttpBackend, useValue: httpBackend },
        FormValidationService,
        { provide: AuthService, useValue: authService },
        { provide: CommonService, useValue: jasmine.createSpyObj('CommonService', ['setTitle']) },
        { provide: AlertMessageService, useValue: jasmine.createSpyObj('AlertMessageService', ['setAlert']) },
        { provide: ActivatedRoute, useValue: route },
        { provide: Router, useValue: router }
      ]
    })
      .overrideComponent(LoginFormComponent, { set: { template: '', providers: [] } })
      .overrideComponent(TwoFactorAuthComponent, { set: { template: '' } })
      .compileComponents();
  });

  const componentTypes: Type<LoginFormComponent | TwoFactorAuthComponent>[] = [
    LoginFormComponent, TwoFactorAuthComponent
  ];
  for (const componentType of componentTypes) {
    describe(componentType.name, () => {
      it('redirects successful login to the dashboard by default', () => {
        const fixture = TestBed.createComponent(componentType);
        fixture.detectChanges();
        fixture.componentInstance.loginForm.setValue({ userName: 'user', password: 'password' });

        fixture.componentInstance.onSubmit();

        expect(router.navigateByUrl).toHaveBeenCalledOnceWith('/dashboard');
      });

      it('preserves a requested URL including its query and fragment', () => {
        route.snapshot.queryParamMap = convertToParamMap({ returnUrl: '/dashboard?tab=one#details' });
        const fixture = TestBed.createComponent(componentType);
        fixture.detectChanges();
        fixture.componentInstance.loginForm.setValue({ userName: 'user', password: 'password' });

        fixture.componentInstance.onSubmit();

        expect(router.navigateByUrl).toHaveBeenCalledOnceWith('/dashboard?tab=one#details');
      });

      it('redirects an already authenticated user away from the login page', () => {
        authService.isLoggedIn.and.returnValue(true);
        route.snapshot.queryParamMap = convertToParamMap({ returnUrl: '/' });

        const fixture = TestBed.createComponent(componentType);
        fixture.detectChanges();

        expect(router.navigateByUrl).toHaveBeenCalledOnceWith('/dashboard');
      });
    });
  }

  it('does not redirect to the dashboard before handling logout', () => {
    router.url = '/auth/logout';
    authService.isLoggedIn.and.returnValue(true);

    const fixture = TestBed.createComponent(LoginFormComponent);
    fixture.detectChanges();

    expect(authService.logoutSessionToken).toHaveBeenCalled();
    expect(authService.clearStorageData).toHaveBeenCalled();
    expect(router.navigateByUrl).not.toHaveBeenCalled();
  });

  it('loads the isolated Google profile without signing into the app', () => {
    route.snapshot.queryParamMap = convertToParamMap({ google: 'success' });
    httpBackend.handle.and.returnValue(of(new HttpResponse({ body: { profile: { subject: '123', name: 'Demo' } } })));
    const fixture = TestBed.createComponent(LoginFormComponent);
    Object.defineProperty(fixture.componentInstance, 'googleDemoUrl', { value: 'http://localhost/google-auth.php' });
    fixture.detectChanges();

    expect(fixture.componentInstance.googleProfile?.subject).toBe('123');
    expect(authService.authenticate).not.toHaveBeenCalled();
    expect(router.navigateByUrl).not.toHaveBeenCalled();
  });

  it('shows an error when the Google demo backend cannot be reached', () => {
    route.snapshot.queryParamMap = convertToParamMap({ google: 'success' });
    httpBackend.handle.and.returnValue(throwError(() => new Error('unavailable')));
    const fixture = TestBed.createComponent(LoginFormComponent);
    Object.defineProperty(fixture.componentInstance, 'googleDemoUrl', { value: 'http://localhost/google-auth.php' });
    fixture.detectChanges();

    expect(fixture.componentInstance.googleMessage).toBe('auth.google.unavailable');
    expect(fixture.componentInstance.googleLoading).toBeFalse();
  });
});
