import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { FormValidationService } from '@core/services/form-validation.service';
import { InputComponent, SelectComponent, TableComponent } from '@ui-kit/index';
import { of } from 'rxjs';
import { ManageLeaveComponent } from './manage-leave.component';

describe('ManageLeaveComponent table', () => {
  let fixture: ComponentFixture<ManageLeaveComponent>;
  let api: { post: jasmine.Spy };
  let router: jasmine.SpyObj<Router>;
  const rows = [
    {
      id: 11, leave_req_id: 'L11', user_id: 2, user_full_name: 'Alice',
      leave_created_on: '2024-01-02', leave_from_date: '2024-03-04', leave_to_date: '2024-03-05',
      leave_type: 'CL', leave_term: 'Full', leave_status: 'A',
      supervisor_approver_id: 10, supervisor_approver_name: 'First Supervisor', supervisor_approver_status: 'V',
      director_approver_id: 20, director_approver_name: 'Second Approver', director_approver_status: 'P'
    },
    {
      id: 12, leave_req_id: 'L12', user_id: 1, user_full_name: 'Bob',
      leave_created_on: null, leave_from_date: null, leave_to_date: null,
      leave_type: 'SL', leave_term: 'Half', leave_status: '?',
      supervisor_approver_id: 30, supervisor_approver_name: 'Same Approver', supervisor_approver_status: 'R',
      director_approver_id: 30, director_approver_name: 'Same Approver', director_approver_status: 'A'
    }
  ];

  beforeEach(async () => {
    api = jasmine.createSpyObj('ApiService', ['post']);
    api.post.and.returnValue(of({ data: { num_rows: 2, data_rows: rows.map(row => ({ ...row })) } }));
    router = jasmine.createSpyObj<Router>('Router', ['navigate'], { url: '/leave/manage' });
    await TestBed.configureTestingModule({
      declarations: [ManageLeaveComponent],
      imports: [ReactiveFormsModule, TableComponent, InputComponent, SelectComponent],
      providers: [
        { provide: ApiService, useValue: api },
        { provide: Router, useValue: router },
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({})) } },
        { provide: CommonService, useValue: { setTitle: jasmine.createSpy('setTitle') } },
        { provide: AlertMessageService, useValue: {} },
        { provide: FormValidationService, useValue: {} }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
    fixture = TestBed.createComponent(ManageLeaveComponent);
    fixture.detectChanges();
  });

  it('renders dates, leave type and readable workflow and leave statuses', () => {
    const tableRows: NodeListOf<HTMLTableRowElement> = fixture.nativeElement.querySelectorAll('app-table tbody tr');
    expect(tableRows.length).toBe(2);
    expect(tableRows[0].cells[0].textContent?.trim()).toBe('02/01/2024');
    expect(tableRows[0].cells[2].textContent?.trim()).toBe('Alice');
    expect(tableRows[0].cells[3].textContent?.trim()).toBe('04/03/2024 - 05/03/2024');
    expect(tableRows[0].cells[4].textContent?.trim()).toBe('CL-Full');
    expect(tableRows[0].cells[5].textContent?.trim()).toBe('First Supervisor - Verified -> Second Approver - Pending');
    expect(tableRows[0].cells[6].textContent?.trim()).toBe('Approved');
    expect(tableRows[1].cells[3].textContent?.trim()).toBe('-');
    expect(tableRows[1].cells[5].textContent?.trim()).toBe('Same Approver - Rejected');
    expect(tableRows[1].cells[6].textContent?.trim()).toBe('');
  });

  it('continues sorting applicants by user ID', () => {
    const header: HTMLTableCellElement = fixture.nativeElement.querySelectorAll('app-table th')[2];
    header.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-table tbody tr').cells[2].textContent.trim()).toBe('Bob');
  });

  it('opens the selected details with the existing navigation state', () => {
    fixture.componentInstance.currentPageIndex = 2;
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('app-table tbody tr td:last-child button');
    button.click();
    expect(router.navigate).toHaveBeenCalledWith(
      ['/leave/details', 11], { state: { fromPage: '/leave/manage', lmCurrentPageIndex: 2 } }
    );
    fixture.componentInstance.isManagePage = false;
    fixture.componentInstance.isHistoryPage = true;
    button.click();
    expect(router.navigate).toHaveBeenCalledWith(
      ['/leave/history-details', 11], { state: { fromPage: '/leave/manage', lmCurrentPageIndex: 2 } }
    );
  });

  it('shows the shared empty message and retains server-side pagination', () => {
    api.post.and.returnValue(of({ data: { num_rows: 0, data_rows: [] } }));
    fixture.componentInstance.paginate({ rows: 25, page: 1 });
    const options = api.post.calls.mostRecent().args[2];
    expect(options.params.get('page')).toBe('1');
    expect(options.params.get('perPage')).toBe('25');
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-table tbody').textContent).toContain('No data found');
  });
});
