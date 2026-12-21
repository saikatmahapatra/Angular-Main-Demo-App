import { HttpParams } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { ViewEmployeesComponent } from './view-employees.component';

describe('ViewEmployeesComponent pagination', () => {
  let component: ViewEmployeesComponent;
  let api: jasmine.SpyObj<{ get: (url: string, options?: { params: HttpParams }) => Observable<unknown> }>;

  beforeEach(async () => {
    api = jasmine.createSpyObj('ApiService', ['get']);
    api.get.and.returnValue(of({ data: { num_rows: 30, data_rows: [] } }));
    await TestBed.configureTestingModule({
      declarations: [ViewEmployeesComponent],
      providers: [
        { provide: ApiService, useValue: api },
        { provide: CommonService, useValue: jasmine.createSpyObj('CommonService', ['setTitle']) },
        { provide: AlertMessageService, useValue: jasmine.createSpyObj('AlertMessageService', ['setAlert']) }
      ]
    }).overrideComponent(ViewEmployeesComponent, { set: { template: '' } }).compileComponents();
    component = TestBed.createComponent(ViewEmployeesComponent).componentInstance;
  });

  it('updates the paginator position and fetches the selected server page', () => {
    component.paginate({ first: 20, rows: 20, page: 1 });

    expect(component.first).toBe(20);
    const params = api.get.calls.mostRecent().args[1]?.params;
    expect(params?.get('page')).toBe('1');
    expect(params?.get('perPage')).toBe('20');
  });

  it('resets the paginator position when starting a new search', () => {
    component.first = 20;
    component.currentPageIndex = 2;
    component.getSearchKeyword('example');

    expect(component.first).toBe(0);
    const params = api.get.calls.mostRecent().args[1]?.params;
    expect(params?.get('page')).toBe('0');
    expect(params?.get('keywords')).toBe('example');
  });
});
