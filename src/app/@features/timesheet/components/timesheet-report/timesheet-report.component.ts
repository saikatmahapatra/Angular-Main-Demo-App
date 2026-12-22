import { DatePipe, Location } from '@angular/common';
import { HttpParams } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy, inject, LOCALE_ID } from '@angular/core';
import { Router } from '@angular/router';
import { UntypedFormBuilder, Validators } from '@angular/forms';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { ExcelService } from '@core/services/excel.service';
import { FormValidationService } from '@core/services/form-validation.service';
import { TableAction, TableColumn } from '@ui-kit/index';
import { PAGINATION_CONFIG } from '@utils/const/common.constant';
import { MyAppConfig } from 'src/app/app.config';


@Component({
  selector: 'app-timesheet-report',
  templateUrl: './timesheet-report.component.html',
  styleUrls: ['./timesheet-report.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class TimesheetReportComponent implements OnInit {
  private readonly datePipe = new DatePipe(inject(LOCALE_ID));
  rangeDates!: Date[];
  minDate!: Date;
  maxDate!: Date;
  userList: any[] = [];
  projectList: any[] = [];
  selectedEmployees = [];
  selectedProjects = [];
  loading = false;
  timesheetData: any = [];
  dataForExcel: any = [];
  showTableDataLoading = false;

  readonly tableCols: TableColumn[] = [
    {
      field: 'timesheet_date',
      header: 'Date',
      displayFormatter: value => this.formatDate(value, 'dd/MM/yyyy')
    },
    { field: 'user_full_name', header: 'Employee Name' },
    { field: 'project_name', header: 'Project Name' },
    { field: 'task_name', header: 'Task Name' },
    { field: 'timesheet_hours', header: 'Hours' },
    {
      field: 'timesheet_description',
      header: 'Description',
      sortable: false,
      displayFormatter: value => this.formatDescription(value)
    }
  ];
  readonly tableActions: TableAction[] = [
    {
      icon: 'pi pi-chart-line',
      severity: 'success',
      tooltip: 'View employee analytics',
      onClick: row => this.openAnalytics('emp', row.timesheet_created_by)
    },
    {
      icon: 'pi pi-chart-line',
      severity: 'info',
      tooltip: 'View project analytics',
      onClick: row => this.openAnalytics('project', row.project_id)
    }
  ];

  myForm = this.fb.group({
    action: ['timesheetReport'],
    dateRange: [null],
    employee: [null],
    projects: [null]
  });

  // Pagination Config
  itemPerPage: number = PAGINATION_CONFIG.itemsPerPage;
  currentPageIndex: number = PAGINATION_CONFIG.currentPageIndex;
  first: number = PAGINATION_CONFIG.first;
  totalRecords: number = PAGINATION_CONFIG.totalRecords;
  itemPerPageDropdown: number[] = PAGINATION_CONFIG.pageSizeOptions;
  paginate(event: any) {
    this.itemPerPage = event.rows;
    this.currentPageIndex = event.page;
    this.getTimesheetData();
  }
  // Pagination Config

  constructor(
    private commonSvc: CommonService,
    private apiSvc: ApiService,
    private fb: UntypedFormBuilder,
    private validator: FormValidationService,
    private excelService: ExcelService,
    private router: Router,
    private location: Location
  ) {
    let today = new Date();
    this.maxDate = today;
    this.commonSvc.setTitle('Timesheet Report');

  }

  ngOnInit(): void {
    this.getUserDropdown();
    this.getProjectDropdown();
    this.getTimesheetData();
  }

  getUserDropdown() {
    this.apiSvc.get(MyAppConfig.apiUrl.userDropdown).subscribe({
      next: (response: any) => {
        this.userList = response?.data;
      }
    });
  }

  getProjectDropdown() {
    this.apiSvc.get(MyAppConfig.apiUrl.projectDropdown).subscribe({
      next: (response: any) => {
        this.projectList = response?.data;
      }
    });
  }

  onSubmit() {
    this.timesheetData = [];
    if (this.myForm.valid && this.myForm.get('action')?.value === 'timesheetReport') {
      this.getTimesheetData();
    }
    else {
      this.loading = false;
      this.validator.validateAllFormFields(this.myForm);
    }
  }

  getTimesheetData() {
    let params = new HttpParams();
    params = params.append('perPage', String(this.itemPerPage));
    params = params.append('page', String(this.currentPageIndex));
    this.showTableDataLoading = true;
    this.apiSvc.post(MyAppConfig.apiUrl.timesheetReport, this.myForm.value, { params: params }).subscribe({
      next: (response: any) => {
        this.dataForExcel = [];
        this.timesheetData = response?.data?.data_rows;
        this.totalRecords = response?.data?.num_rows;
        this.showTableDataLoading = false;
      },
      error: () => { this.loading = false; this.showTableDataLoading = false; },
      complete: () => { this.loading = false; this.showTableDataLoading = false; }
    });
  }

  exportToExcel() {
    const fileToExport = this.timesheetData.map((item: any) => {
      return {
        "ID": item?.id,
        "TIMESHEET DATE": item?.timesheet_date,
        "EMPLOYEE NAME": item?.user_full_name,
        "PROJECT NAME": item?.project_name + ' ' + item?.project_code,
        "TASK NAME": item?.task_name,
        "DESCRIPTION": item?.timesheet_description || '-',
        "LOGGED HOURS": item?.timesheet_hours,
        "LOGEED ON": item?.timesheet_created_on,
        "UPDATED ON": item?.timesheet_updated_on || '-'
      }
    });
    this.excelService.exportToExcel(fileToExport, 'Timesheet-Report');
  }

  resetForm() {
    this.myForm.reset({
      action: 'timesheetReport',
      dateRange: null,
      employee: null,
      projects: null
    });
    this.getTimesheetData();
  }

  private formatDate(value: unknown, format: string): string {
    if (!value) return '-';
    if (typeof value !== 'string' && typeof value !== 'number' && !(value instanceof Date)) {
      throw new TypeError('Invalid timesheet date');
    }
    return this.datePipe.transform(value, format) ?? '';
  }

  private formatDescription(value: unknown): string {
    if (value === undefined || value === null || value === '') return '-';
    if (typeof value !== 'string') return String(value);
    return new DOMParser().parseFromString(value, 'text/html').body.textContent?.trim() || '-';
  }

  private openAnalytics(type: 'emp' | 'project', id: string | number): void {
    const url = this.router.serializeUrl(
      this.router.createUrlTree(['/dashboard/analytics', type, id])
    );
    window.open(this.location.prepareExternalUrl(url), '_blank', 'noopener,noreferrer');
  }

}


