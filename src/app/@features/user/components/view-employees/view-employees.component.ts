import { HttpParams } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { TableColumn } from '@ui-kit/index';
import { PAGINATION_CONFIG } from '@utils/const/common.constant';
import { MyAppConfig } from 'src/app/app.config';

@Component({
  selector: 'app-view-employees',
  templateUrl: './view-employees.component.html',
  styleUrls: ['./view-employees.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ViewEmployeesComponent implements OnInit {
  public empList: any = [];
  loading: boolean = true;
  searchKeyword = '';
  showTableDataLoading = false;
  // Pagination Config
  itemPerPage: number = PAGINATION_CONFIG.itemsPerPage;
  currentPageIndex: number = PAGINATION_CONFIG.currentPageIndex;
  first: number = PAGINATION_CONFIG.first;
  totalRecords: number = PAGINATION_CONFIG.totalRecords;
  itemPerPageDropdown: number[] = PAGINATION_CONFIG.pageSizeOptions;
  readonly tableCols: TableColumn[] = [
    { field: 'user_full_name', header: 'Name', sortable: true },
    {
      field: 'user_email',
      header: 'Email',
      sortable: true,
      showValueTooltip: true,
      displayFormatter: value => typeof value === 'string' ? value.slice(0, 20) + '...' : ''
    },
    { field: 'user_account_id', header: 'Emp ID', sortable: true },
    { field: 'designation_name', header: 'Designation', sortable: true },
    { field: 'department_name', header: 'Department', sortable: true },
    { field: 'base_work_location_name', header: 'Work Loc.', sortable: true },
    { field: 'user_phone', header: 'Phone', sortable: true }
  ];

  paginate(event: any) {
    this.itemPerPage = event.rows;
    this.currentPageIndex = event.page;
    this.first = event.first;
    this.getEmpList();
  }
  // Pagination Config

  constructor(
    private apiSvc: ApiService,
    private commonSvc: CommonService,
    private alertMessageService: AlertMessageService
  ) {
    this.commonSvc.setTitle('Employees');
  }

  ngOnInit(): void {
    this.getEmpList();
  }

  getSearchKeyword(str: string) {
    this.searchKeyword = str;
    this.resetPagination();
    this.getEmpList();
  }

  resetPagination() {
    this.currentPageIndex = 0;
    this.totalRecords = 0;
    this.itemPerPage = 10;
    this.first = 0;
  }

  getEmpList() {
    //this.empList = [];
    let options = {};
    let queryParams = new HttpParams();
    queryParams = queryParams.append('perPage', String(this.itemPerPage));
    queryParams = queryParams.append('page', String(this.currentPageIndex));
    this.showTableDataLoading = true;
    if (this.searchKeyword.trim()) {
      queryParams = queryParams.append('keywords', this.searchKeyword.trim());
    }
    options = { params: queryParams };
    this.apiSvc.get(MyAppConfig.apiUrl.getEmployees, options).subscribe({
      next: (val: any) => {
        this.totalRecords = val?.data?.num_rows;
        this.empList = val?.data?.data_rows || [];
        this.loading = false;
        this.showTableDataLoading = false;
      }
    });
  }

}
