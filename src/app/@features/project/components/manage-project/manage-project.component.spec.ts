import { CommonModule, Location } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, UrlTree } from '@angular/router';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { TableComponent } from '@ui-kit/index';
import { of } from 'rxjs';
import { ManageProjectComponent } from './manage-project.component';

describe('ManageProjectComponent', () => {
  let fixture: ComponentFixture<ManageProjectComponent>;
  let api: { get: jasmine.Spy };
  let router: jasmine.SpyObj<Router>;
  const rows = [
    { id: 1, project_name: 'Alpha', project_code: 'A', project_start_date: '2024-01-02',
      project_end_date: null, project_status: 'Y', created_on: null,
      project_desc: '<b>Details</b>', updated_on: null },
    { id: 2, project_name: 'Beta', project_code: 'B', project_start_date: null,
      project_end_date: '2024-03-04', project_status: 'N', created_on: null }
  ];

  beforeEach(async () => {
    api = jasmine.createSpyObj('ApiService', ['get']);
    api.get.and.returnValue(of({ data: { num_rows: 30, data_rows: rows } }));
    router = jasmine.createSpyObj<Router>('Router', ['navigate', 'createUrlTree', 'serializeUrl']);
    router.createUrlTree.and.returnValue(new UrlTree());
    router.serializeUrl.and.returnValue('/dashboard/analytics/project/1');
    await TestBed.configureTestingModule({
      declarations: [ManageProjectComponent],
      imports: [CommonModule, TableComponent],
      providers: [
        { provide: ApiService, useValue: api },
        { provide: Router, useValue: router },
        { provide: Location, useValue: { prepareExternalUrl: (url: string) => `/base${url}` } },
        { provide: CommonService, useValue: { setTitle: jasmine.createSpy('setTitle') } },
        { provide: AlertMessageService, useValue: {} }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
    fixture = TestBed.createComponent(ManageProjectComponent);
    fixture.detectChanges();
  });

  it('renders formatted project dates and statuses', () => {
    const tableRows: NodeListOf<HTMLTableRowElement> = fixture.nativeElement.querySelectorAll('app-table > p-table tbody > tr');
    expect(tableRows.length).toBe(2);
    expect(tableRows[0].cells[1].textContent?.trim()).toBe('Alpha');
    expect(tableRows[0].cells[3].textContent?.trim()).toBe('02/01/2024');
    expect(tableRows[0].cells[4].textContent?.trim()).toBe('-');
    expect(tableRows[0].cells[5].textContent?.trim()).toBe('Active');
    expect(tableRows[1].cells[4].textContent?.trim()).toBe('04/03/2024');
    expect(tableRows[1].cells[5].textContent?.trim()).toBe('Inactive');
  });

  it('expands project details', () => {
    const toggle: HTMLButtonElement = fixture.nativeElement.querySelector('app-table tbody tr td button');
    toggle.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-table tbody').textContent).toContain('Details');
    expect(fixture.nativeElement.querySelector('app-table tbody').textContent).toContain('Updated On');
  });

  it('edits the selected project and opens analytics in a new tab', () => {
    const open = spyOn(window, 'open');
    const actions: NodeListOf<HTMLButtonElement> = fixture.nativeElement.querySelectorAll('app-table tbody tr:first-child td:last-child button');
    actions[0].click();
    expect(router.navigate).toHaveBeenCalledWith(['/project/edit-project', 1]);
    actions[1].click();
    expect(router.createUrlTree).toHaveBeenCalledWith(['/dashboard/analytics/project/', 1]);
    expect(open).toHaveBeenCalledWith('/base/dashboard/analytics/project/1', '_blank', 'noopener,noreferrer');
  });

  it('retains the selected page and fetches its results', () => {
    fixture.componentInstance.paginate({ rows: 10, page: 1, first: 10 });
    expect(fixture.componentInstance.first).toBe(10);
    const options = api.get.calls.mostRecent().args[1];
    expect(options.params.get('page')).toBe('1');
    expect(options.params.get('perPage')).toBe('10');
  });

  it('shows the shared table empty message', () => {
    fixture.componentInstance.dataRow = [];
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-table tbody').textContent).toContain('No data found');
  });
});
