import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, UntypedFormBuilder, FormGroup, Validators, FormArray, NgForm } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { AlertMessageService } from '@core/services/alert-message.service';
import { FormValidationService } from '@core/services/form-validation.service';
import { CommonService } from '@core/services/common.service';
@Component({
    selector: 'app-two-factor-auth',
    templateUrl: './two-factor-auth.component.html',
    styleUrls: ['./two-factor-auth.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class TwoFactorAuthComponent {
  submitted = false;
  loading = false;

  constructor(
    private commonSvc: CommonService,
    private fb: UntypedFormBuilder,
    private authSvc: AuthService,
    private alertMessageService: AlertMessageService,
    private route: ActivatedRoute,
    private router: Router,
    private formValidationSvc: FormValidationService
  ) {
    this.commonSvc.setTitle('Login');
  }

  loginForm = this.fb.group({
    userName: ['', [Validators.required, this.formValidationSvc.notEmpty]],
    password: ['', [Validators.required, this.formValidationSvc.notEmpty]]
  })

  ngOnInit(): void {
    const logout = this.route.snapshot.queryParamMap.get('logout');
    if (logout) {
      this.logout();
    } else if (this.authSvc.isLoggedIn()) {
      this.redirectAfterLogin();
    }
  }

  get f() { return this.loginForm.controls; }

  onSubmit() {
    this.submitted = true;
    this.loading = true;
    if (this.loginForm.valid) {
      const postData = this.loginForm.value;
      this.authSvc.authenticate(postData).subscribe({
        next: (response: any) => {
          this.redirectAfterLogin();
        },
        error: () => { this.loading = false; },
        complete: () => { this.loading = false; }
      });

    } else {
      this.loading = false;
      this.formValidationSvc.validateAllFormFields(this.loginForm);
    }

  }

  logout() {
    this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: 'You have been logged out.' }, true);
    this.authSvc.clearStorageData();
  }

  private redirectAfterLogin(): void {
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    this.router.navigateByUrl(returnUrl && returnUrl !== '/' ? returnUrl : '/dashboard');
  }
}
