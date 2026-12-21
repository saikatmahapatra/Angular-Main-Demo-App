import { TestBed } from '@angular/core/testing';
import { UntypedFormBuilder } from '@angular/forms';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { MessageService } from 'primeng/api';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { ManageUsersComponent } from './manage-users.component';

describe('ManageUsersComponent actions', () => {
  let component: ManageUsersComponent;
  let router: jasmine.SpyObj<Router>;
  let alerts: jasmine.SpyObj<AlertMessageService>;

  beforeEach(async () => {
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    alerts = jasmine.createSpyObj<AlertMessageService>('AlertMessageService', ['setAlert']);
    const api = jasmine.createSpyObj<{ get: () => Observable<unknown> }>('ApiService', ['get']);
    api.get.and.returnValue(of({ data: { num_rows: 0, data_rows: [] } }));

    await TestBed.configureTestingModule({
      declarations: [ManageUsersComponent],
      providers: [
        UntypedFormBuilder,
        { provide: ApiService, useValue: api },
        { provide: CommonService, useValue: jasmine.createSpyObj('CommonService', ['setTitle']) },
        { provide: AlertMessageService, useValue: alerts },
        { provide: Router, useValue: router },
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({})) } },
        { provide: MessageService, useValue: jasmine.createSpyObj('MessageService', ['add']) }
      ]
    }).overrideComponent(ManageUsersComponent, { set: { template: '', providers: [] } }).compileComponents();

    const fixture = TestBed.createComponent(ManageUsersComponent);
    fixture.detectChanges();
    component = fixture.componentInstance;
    component.currentPageIndex = 2;
  });

  it('opens the selected profile and preserves the list page', () => {
    component.userTableActions[0].onClick({ id: '42' });

    expect(router.navigate).toHaveBeenCalledOnceWith(
      ['/emp/view-emp-profile', '42'], { state: { manageUserPageIndex: 2 } }
    );
  });

  it('opens the selected employee for editing', () => {
    component.userTableActions[1].onClick({ id: 42 });

    expect(router.navigate).toHaveBeenCalledOnceWith(
      ['/emp/edit', 42], { state: { manageUserPageIndex: 2 } }
    );
  });

  it('opens the account closure workflow without deleting immediately', () => {
    component.userTableActions[2].onClick({ id: 42 });

    expect(router.navigate).toHaveBeenCalledOnceWith(
      ['/emp/edit', 42], { state: { manageUserPageIndex: 2, closeUserAccount: true } }
    );
  });

  it('reports a missing ID instead of navigating', () => {
    component.userTableActions[2].onClick({ id: ' ' });

    expect(router.navigate).not.toHaveBeenCalled();
    expect(alerts.setAlert).toHaveBeenCalledWith(jasmine.objectContaining({ severity: 'error' }));
  });
});
