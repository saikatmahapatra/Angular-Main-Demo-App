import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { TableComponent } from '@ui-kit/index';
import { of } from 'rxjs';
import { ManageTaskComponent } from './manage-task.component';

describe('ManageTaskComponent', () => {
  let fixture: ComponentFixture<ManageTaskComponent>;
  let api: { get: jasmine.Spy };
  let router: jasmine.SpyObj<Router>;
  const rows = [
    { id: 1, task_name: 'Task', task_status: 'Y', level: '1' },
    { id: 2, task_name: 'Subtask', task_status: 'N', level: '2', subtask_parent_name: 'Parent' },
    { id: 3, task_name: 'Other', task_status: '?', level: '1' }
  ];

  beforeEach(async () => {
    api = jasmine.createSpyObj('ApiService', ['get']);
    api.get.and.returnValue(of({ data: { num_rows: 30, data_rows: rows } }));
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    await TestBed.configureTestingModule({
      declarations: [ManageTaskComponent],
      imports: [TableComponent],
      providers: [
        { provide: ApiService, useValue: api },
        { provide: Router, useValue: router },
        { provide: CommonService, useValue: { setTitle: jasmine.createSpy('setTitle') } },
        { provide: AlertMessageService, useValue: {} }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
    fixture = TestBed.createComponent(ManageTaskComponent);
    fixture.detectChanges();
  });

  it('renders task names, subtask parents and readable statuses', () => {
    const tableRows: NodeListOf<HTMLTableRowElement> = fixture.nativeElement.querySelectorAll('app-table tbody tr');
    expect(tableRows.length).toBe(3);
    expect(tableRows[0].cells[0].textContent?.trim()).toBe('Task');
    expect(tableRows[0].cells[1].textContent?.trim()).toBe('Active');
    expect(tableRows[1].cells[0].textContent?.trim()).toBe('Parent > Subtask');
    expect(tableRows[1].cells[1].textContent?.trim()).toBe('Inactive');
    expect(tableRows[2].cells[1].textContent?.trim()).toBe('');
  });

  it('navigates to edit the selected task', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelectorAll('app-table tbody tr')[1].querySelector('button');
    button.click();
    expect(router.navigate).toHaveBeenCalledWith(['/project/edit-task', 2]);
  });

  it('retains the selected page and fetches its results', () => {
    fixture.componentInstance.paginate({ rows: 10, page: 1, first: 10 });
    expect(fixture.componentInstance.first).toBe(10);
    const options = api.get.calls.mostRecent().args[1];
    expect(options.params.get('page')).toBe('1');
    expect(options.params.get('perPage')).toBe('10');
  });

  it('shows the existing empty message', () => {
    fixture.componentInstance.dataRow = [];
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-table tbody').textContent).toContain('No records found.');
  });
});
