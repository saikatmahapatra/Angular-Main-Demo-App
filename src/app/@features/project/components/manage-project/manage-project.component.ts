import { DatePipe, Location } from '@angular/common';
import { HttpParams } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy, inject, LOCALE_ID } from '@angular/core';
import { Route, Router } from '@angular/router';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { TableAction, TableColumn } from '@ui-kit/index';
import { PAGINATION_CONFIG } from '@utils/const/common.constant';
import { MyAppConfig } from 'src/app/app.config';

@Component({
  selector: 'app-manage-project',
  templateUrl: './manage-project.component.html',
  styleUrls: ['./manage-project.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ManageProjectComponent implements OnInit {
  private readonly datePipe = new DatePipe(inject(LOCALE_ID));
  dataRow: any;
  showTableDataLoading = false;

  readonly tableCols: TableColumn[] = [
    { field: 'project_name', header: 'Name', sortable: true },
    { field: 'project_code', header: 'Code', sortable: true },
    { field: 'project_start_date', header: 'Start Date', sortable: true,
      displayFormatter: value => this.formatDate(value, 'dd/MM/yyyy') },
    { field: 'project_end_date', header: 'End Date', sortable: true,
      displayFormatter: value => this.formatDate(value, 'dd/MM/yyyy') },
    { field: 'project_status', header: 'Status', sortable: true,
      displayFormatter: value => value === 'Y' ? 'Active' : value === 'N' ? 'Inactive' : '' },
    { field: 'created_on', header: 'Added On', sortable: true,
      displayFormatter: value => this.formatDate(value, 'dd/MM/yyyy h:mm:ss a') }
  ];
  readonly tableActions: TableAction[] = [
    { icon: 'pi pi-pencil', severity: 'secondary', tooltip: 'Edit', onClick: row => this.editItem(row) },
    { icon: 'pi pi-chart-line', severity: 'info', tooltip: 'Analytics', onClick: row => this.redirectPage(row) }
  ];

  // Pagination Config
  itemPerPage: number = PAGINATION_CONFIG.itemsPerPage;
  currentPageIndex: number = PAGINATION_CONFIG.currentPageIndex;
  first: number = PAGINATION_CONFIG.first;
  totalRecords: number = PAGINATION_CONFIG.totalRecords;
  itemPerPageDropdown: number[] = PAGINATION_CONFIG.pageSizeOptions;
  paginate(event: any) {
    this.itemPerPage = event.rows;
    this.currentPageIndex = event.page;
    this.first = event.first;
    this.getProjects();
  }
  // Pagination Config ends

  constructor(
    private commonSvc: CommonService,
    public apiSvc: ApiService,
    private alertMessageService: AlertMessageService,
    private router: Router,
    private location: Location) {
    this.commonSvc.setTitle('Manage Projects');
  }

  ngOnInit(): void {
    this.getProjects();
  }

  getProjects() {
    let params = new HttpParams();
    params = params.append('perPage', String(this.itemPerPage));
    params = params.append('page', String(this.currentPageIndex));
    this.showTableDataLoading = true;
    this.apiSvc.get(MyAppConfig.apiUrl.getProject, { params: params }).subscribe((response: any) => {
      this.totalRecords = response?.data['num_rows'];
      this.dataRow = response?.data['data_rows'];
      this.showTableDataLoading = false;
    });
  }

  editItem(data: any) {
    this.router.navigate(['/project/edit-project', data.id]);
  }

  redirectPage(data: any) {
    const url = this.router.serializeUrl(this.router.createUrlTree(['/dashboard/analytics/project/', data.id]));
    window.open(this.location.prepareExternalUrl(url), '_blank', 'noopener,noreferrer');
  }

  private formatDate(value: unknown, format: string): string {
    if (!value) return '-';
    if (typeof value !== 'string' && typeof value !== 'number' && !(value instanceof Date)) {
      throw new TypeError('Invalid project date');
    }
    return this.datePipe.transform(value, format) ?? '';
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  // deleteItem(data: any) {
  //   let queryParams = new HttpParams();
  //   if (data?.id) {
  //     queryParams = queryParams.append('id', data?.id);
  //   }
  //   let options = {};
  //   options = { params: queryParams };
  //   this.apiSvc.delete(MyAppConfig.apiUrl.deleteProject, options).subscribe((response: any) => {
  //     this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: response.message });
  //     this.getProjects();
  //   });
  // }

}
