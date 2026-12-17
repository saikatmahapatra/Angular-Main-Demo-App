import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '@env/environment';
import { AuthService } from './auth.service';

describe('AuthService mock authentication', () => {
  let originalProduction: boolean;
  let originalMock: boolean;
  let originalProfile: string | null;
  let service: AuthService;

  beforeEach(() => {
    originalProduction = environment.production;
    originalMock = environment.mockAuthentication;
    originalProfile = localStorage.getItem('userProfile');
    environment.production = false;
    environment.mockAuthentication = true;
    service = new AuthService(
      jasmine.createSpyObj<HttpClient>('HttpClient', ['get', 'post']),
      jasmine.createSpyObj<Router>('Router', ['navigate'])
    );
  });

  afterEach(() => {
    environment.production = originalProduction;
    environment.mockAuthentication = originalMock;
    if (originalProfile === null) {
      localStorage.removeItem('userProfile');
    } else {
      localStorage.setItem('userProfile', originalProfile);
    }
  });

  it('supplies a demo admin profile without changing stored credentials', () => {
    const stored = JSON.stringify({ id: 'real-user', user_role: '2' });
    localStorage.setItem('userProfile', stored);

    expect(service.isMockAuthenticationEnabled()).toBeTrue();
    expect(service.getUserId()).toBe('1');
    expect(service.getRoleId()).toBe('1');
    expect(localStorage.getItem('userProfile')).toBe(stored);
  });

  it('uses the stored profile when mock mode is disabled', () => {
    environment.mockAuthentication = false;
    localStorage.setItem('userProfile', JSON.stringify({ id: 'real-user', user_role: '2' }));

    expect(service.isMockAuthenticationEnabled()).toBeFalse();
    expect(service.getUserId()).toBe('real-user');
    expect(service.getRoleId()).toBe('2');
  });

  it('cannot enable mock authentication in production', () => {
    environment.production = true;
    environment.mockAuthentication = true;

    expect(service.isMockAuthenticationEnabled()).toBeFalse();
  });
});
