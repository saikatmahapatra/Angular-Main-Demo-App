import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { MyAppConfig } from 'src/app/app.config';
import { environment } from '@env/environment';

const MOCK_USER = {
  id: '1',
  user_role: '1',
  user_role_name: 'Admin',
  user_full_name: 'Demo User',
  user_email: 'demo@example.test'
};
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedInUserSubject!: BehaviorSubject<any>;
  public loggedInUser!: Observable<any>;

  constructor(private http: HttpClient, private router: Router) {
    const loggedInData: any = localStorage.getItem('userProfile');
    this.loggedInUserSubject = new BehaviorSubject<any>(
      this.isMockAuthenticationEnabled() ? { ...MOCK_USER } : JSON.parse(loggedInData)
    );
    this.loggedInUser = this.loggedInUserSubject.asObservable();
  }

  isTokenExpired() {
    return false;
  }

  isMockAuthenticationEnabled(): boolean {
    return !environment.production && environment.mockAuthentication;
  }

  isLoggedIn() {
    const authToken = this.getToken();
    return (authToken !== null) ? true : false;
  }

  authenticate(postData: any) {
    return this.http.post<any>(MyAppConfig.apiBaseUrl + MyAppConfig.apiUrl.authenticate, postData)
      .pipe(map(response => {
        localStorage.setItem('userProfile', JSON.stringify(response.data));
        localStorage.setItem('access_token', response.token);
        this.loggedInUserSubject.next(response.data);
        return response.data;
      }), catchError((err) => {
        //err.statusText = err?.error?.data?.message;
        return throwError(err); //Rethrow it back to component
      }));
  }

  getToken() {
    return localStorage.getItem('access_token');
  }

  getUser() {
    if (this.isMockAuthenticationEnabled()) {
      return { ...MOCK_USER };
    }
    return JSON.parse(localStorage.getItem('userProfile') || '') || {};
  }

  logoutSessionToken() {
    return this.http.get(MyAppConfig.apiBaseUrl + MyAppConfig.apiUrl.logout);
  }

  clearStorageData() {
    localStorage.removeItem('userProfile');
    localStorage.removeItem('access_token');
    this.loggedInUserSubject.next(null);
    this.router.navigate(['auth/login']);
  }

  validateToken() {
    return this.http.get(MyAppConfig.apiBaseUrl + MyAppConfig.apiUrl.validateToken);
  }

  validateRolePermissions() {
    return this.http.get<any>(MyAppConfig.apiBaseUrl + MyAppConfig.apiUrl.validateRolePermissions);
  }

  getUserId() {
    const user = this.getUser();
    return user.id;
  }

  getRoleId() {
    const user = this.getUser();
    return user.user_role;
  }

  checkUSerRole() {

  }
}
