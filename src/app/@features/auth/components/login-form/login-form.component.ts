import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { UntypedFormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { FormValidationService } from '@core/services/form-validation.service';
import { CommonService } from '@core/services/common.service';
import { HttpBackend, HttpClient, HttpErrorResponse } from '@angular/common/http';
import { AlertMessageService } from '@core/services/alert-message.service';
import { environment } from '@env/environment';

interface GoogleDemoProfile {
  subject: string;
  name?: string;
  email?: string;
}

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.scss'],
  providers: [AuthService, FormValidationService],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class LoginFormComponent implements OnInit {
  submitted = false;
  loading = false;
  readonly googleDemoEnabled = !environment.production;
  readonly googleDemoUrl = environment.production ? '' : environment.googleDemoUrl;
  googleProfile: GoogleDemoProfile | null = null;
  googleMessage = '';
  googleLoading = false;
  private readonly googleHttp: HttpClient;

  constructor(
    private readonly commonSvc: CommonService,
    private readonly fb: UntypedFormBuilder,
    private readonly authSvc: AuthService,
    private readonly route: ActivatedRoute,
    private readonly alertMessageService: AlertMessageService,
    httpBackend: HttpBackend,
    private readonly router: Router,
    private readonly formValidationSvc: FormValidationService
  ) {
    // Keep demo errors and credentials separate from the app's auth interceptors.
    this.googleHttp = new HttpClient(httpBackend);
    this.commonSvc.setTitle('Login');
  }

  loginForm = this.fb.group({
    userName: ['', [Validators.required, this.formValidationSvc.notEmpty]],
    password: ['', [Validators.required, this.formValidationSvc.notEmpty]]
  })

  ngOnInit(): void {
    if (this.router.url === '/auth/logout') {
      this.loading = true;
      this.authSvc.logoutSessionToken().subscribe({
        next: (response: any) => {
        },
        error: (err: HttpErrorResponse) => {
          this.alertMessageService.setAlert({ severity: 'error', summary: 'Error', detail: 'An error occurred while logging out.' });
          this.loading = false;
        },
        complete: () => {
          this.loading = false;
          this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: 'You have been logged out.' });
          this.authSvc.clearStorageData();
        }
      });
    } else if (this.authSvc.isLoggedIn()) {
      this.redirectAfterLogin();
    } else if (this.googleDemoUrl) {
      const status = this.route.snapshot.queryParamMap.get('google');
      if (status === 'success') {
        this.loadGoogleSession();
      } else if (status === 'unconfigured' || status === 'cancelled' || status === 'invalid' || status === 'failed') {
        this.googleMessage = `auth.google.${status}`;
      }
    }
  }

  get f() { return this.loginForm.controls; }

  loadGoogleSession(): void {
    this.googleLoading = true;
    this.googleMessage = '';
    this.googleHttp.get<{ profile: GoogleDemoProfile | null }>(`${this.googleDemoUrl}?action=profile`, { withCredentials: true })
      .subscribe({
        next: response => {
          this.googleProfile = response.profile;
          if (!response.profile) this.googleMessage = 'auth.google.noSession';
          this.googleLoading = false;
        },
        error: () => {
          this.googleMessage = 'auth.google.unavailable';
          this.googleLoading = false;
        }
      });
  }

  logoutGoogleSession(): void {
    this.googleLoading = true;
    this.googleHttp.post(`${this.googleDemoUrl}?action=logout`, null, { withCredentials: true }).subscribe({
      next: () => {
        this.googleProfile = null;
        this.googleMessage = 'auth.google.signedOut';
        this.googleLoading = false;
      },
      error: () => {
        this.googleMessage = 'auth.google.unavailable';
        this.googleLoading = false;
      }
    });
  }

  onSubmit() {
    this.submitted = true;
    this.loading = true;
    if (this.loginForm.valid) {
      const postData = this.loginForm.value;
      this.authSvc.authenticate(postData).subscribe({
        next: (response: any) => {
          this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: 'Redirecting...' });
          this.redirectAfterLogin();
        },
        error: () => {
          this.loading = false;
          this.alertMessageService.setAlert({ severity: 'error', summary: 'Error', detail: 'An error occurred while logging in.' });
        },
        complete: () => { this.loading = false; }
      });

    } else {
      this.loading = false;
      this.formValidationSvc.validateAllFormFields(this.loginForm);
    }

  }

  private redirectAfterLogin(): void {
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    this.router.navigateByUrl(returnUrl && returnUrl !== '/' ? returnUrl : '/dashboard');
  }
}
