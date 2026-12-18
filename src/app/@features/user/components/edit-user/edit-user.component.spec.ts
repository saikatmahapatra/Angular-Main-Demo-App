import { TestBed } from '@angular/core/testing';
import { UntypedFormBuilder } from '@angular/forms';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { FormValidationService } from '@core/services/form-validation.service';
import { MyAppConfig } from 'src/app/app.config';
import { EditUserComponent } from './edit-user.component';

describe('EditUserComponent account closure', () => {
  let api: jasmine.SpyObj<{
    get: (url: string) => Observable<unknown>;
    post: (url: string, data: unknown) => Observable<unknown>;
  }>;
  let previousState: unknown;
  let userStatus: string;

  beforeEach(async () => {
    previousState = history.state;
    userStatus = 'Y';
    api = jasmine.createSpyObj('ApiService', ['get', 'post']);
    api.get.and.callFake(url => {
      if (url === MyAppConfig.apiUrl.userFormData) {
        return of({ data: {} });
      }
      return of({ data: { user: [{ id: '42', user_status: userStatus }] } });
    });
    api.post.and.returnValue(of({ message: 'Saved' }));

    await TestBed.configureTestingModule({
      declarations: [EditUserComponent],
      providers: [
        UntypedFormBuilder,
        FormValidationService,
        { provide: ApiService, useValue: api },
        { provide: AlertMessageService, useValue: jasmine.createSpyObj('AlertMessageService', ['setAlert']) },
        { provide: CommonService, useValue: jasmine.createSpyObj('CommonService', ['setTitle']) },
        { provide: Router, useValue: jasmine.createSpyObj('Router', ['navigate']) },
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ id: '42' })) } }
      ]
    }).overrideComponent(EditUserComponent, { set: { template: '' } }).compileComponents();
  });

  afterEach(() => history.replaceState(previousState, ''));

  it('preselects closure, requires a release date, and only submits on confirmation', () => {
    history.replaceState({ manageUserPageIndex: 2, closeUserAccount: true }, '');
    const fixture = TestBed.createComponent(EditUserComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;

    expect(component.userStatusForm.value.accountStatus).toBe('A');
    expect(component.userStatusForm.controls['dateOfRelease'].hasError('required')).toBeTrue();
    expect(api.post).not.toHaveBeenCalled();

    component.onSubmitUserStatus();
    expect(api.post).not.toHaveBeenCalled();

    component.userStatusForm.controls['dateOfRelease'].setValue(new Date(2026, 11, 18));
    component.onSubmitUserStatus();
    expect(api.post).toHaveBeenCalledWith(MyAppConfig.apiUrl.updateUserStatus, jasmine.objectContaining({
      id: '42', action: 'editUserStatus', accountStatus: 'A'
    }));
  });

  it('keeps the existing status during ordinary edits', () => {
    history.replaceState({ manageUserPageIndex: 2 }, '');
    const fixture = TestBed.createComponent(EditUserComponent);
    fixture.detectChanges();

    expect(fixture.componentInstance.userStatusForm.value.accountStatus).toBe('Y');
  });

  it('does not reopen an already closed account', () => {
    userStatus = 'A';
    history.replaceState({ closeUserAccount: true }, '');
    const fixture = TestBed.createComponent(EditUserComponent);
    fixture.detectChanges();

    expect(fixture.componentInstance.userStatusForm.value.accountStatus).toBe('A');
    expect(api.post).not.toHaveBeenCalled();
  });
});
