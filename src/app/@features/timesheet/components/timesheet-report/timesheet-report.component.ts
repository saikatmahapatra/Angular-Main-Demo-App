import { HttpParams } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { UntypedFormBuilder, Validators } from '@angular/forms';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { ExcelService } from '@core/services/excel.service';
import { FormValidationService } from '@core/services/form-validation.service';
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
    private excelService: ExcelService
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

}


