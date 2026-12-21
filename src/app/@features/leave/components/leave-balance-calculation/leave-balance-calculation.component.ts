import { DatePipe } from '@angular/common';
import { HttpParams } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy, inject, LOCALE_ID } from '@angular/core';
import { Router } from '@angular/router';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { ExcelService } from '@core/services/excel.service';
import { TableAction, TableColumn } from '@ui-kit/index';
import { PAGINATION_CONFIG } from '@utils/const/common.constant';
import { MyAppConfig } from 'src/app/app.config';
import * as XLSX from 'xlsx';
@Component({
  selector: 'app-leave-balance-calculation',
  templateUrl: './leave-balance-calculation.component.html',
  styleUrls: ['./leave-balance-calculation.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class LeaveBalanceCalculationComponent implements OnInit {

  private readonly datePipe = new DatePipe(inject(LOCALE_ID));
  dataRow = [];
  showTableDataLoading = false;
  dataForExcel: any = [];
  leaveBalJson !: string;
  postData: any = [];
  readonly tableCols: TableColumn[] = [
    { field: 'user_full_name', header: 'Active Employee Name', sortable: false },
    ...['cl', 'sl', 'pl', 'ol', 'co'].map(field => ({
      field,
      header: field.toUpperCase(),
      sortable: false,
      displayFormatter: (value: unknown) => value ? String(value) : '--'
    })),
    {
      field: 'leave_balance_bulk_updated_on',
      header: 'Bulk Updated On',
      sortable: false,
      displayFormatter: value => this.formatUpdatedOn(value)
    }
  ];
  readonly tableActions: TableAction[] = [{
    icon: 'pi pi-cog',
    severity: 'secondary',
    tooltip: 'Edit employee',
    onClick: (row: unknown) => {
      if (typeof row === 'object' && row !== null && 'user_id' in row) {
        const id = row.user_id;
        if ((typeof id === 'string' && id.trim().length > 0) ||
          (typeof id === 'number' && Number.isFinite(id))) {
          this.editUserProfile(id);
          return;
        }
      }
      this.alertMessageService.setAlert({
        severity: 'error',
        summary: 'Error',
        detail: 'Cannot open this employee because the employee ID is missing.'
      });
    }
  }];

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
    this.getLeaveBalance();
  }
  // Pagination Config ends
  constructor(
    private commonSvc: CommonService,
    private apiSvc: ApiService,
    private router: Router,
    private excelService: ExcelService,
    private alertMessageService: AlertMessageService
  ) {
    this.commonSvc.setTitle('View & Upload Leave Balance');
  }

  ngOnInit(): void {
    this.getLeaveBalance();
  }

  getLeaveBalance() {
    let params = new HttpParams();
    params = params.append('perPage', String(this.itemPerPage));
    params = params.append('page', String(this.currentPageIndex));
    this.apiSvc.get(MyAppConfig.apiUrl.getEmpLeaveBalance, { params: params }).subscribe({
      next: (response: any) => {
        //console.log(response);
        this.dataForExcel = [];
        this.showTableDataLoading = false;
        this.dataRow = response?.data?.data_rows || [];
        this.totalRecords = response?.data?.num_rows || 0;
      },
      error: () => { this.showTableDataLoading = false; },
      complete: () => { this.showTableDataLoading = false; }
    })
  }

  private formatUpdatedOn(value: unknown): string {
    if (value === null || value === undefined) return '';
    if (typeof value !== 'string' && typeof value !== 'number' && !(value instanceof Date)) {
      throw new TypeError('Invalid leave balance update date');
    }
    return this.datePipe.transform(value, 'dd/MM/yyyy h:mm:ss a') ?? '';
  }

  editUserProfile(id: string | number) {
    this.router.navigate(['/emp/edit', id]);
  }

  exportToExcel() {
    const fileToExport = this.dataRow.map((item: any) => {
      return {
        "UID": item?.user_id || '-',
        "EMPLOYEE_NAME": item?.user_full_name || '-',
        "CL": item?.cl || 0,
        "SL": item?.sl || 0,
        "PL": item?.pl || 0,
        "OL": item?.ol || 0,
        "CO": item?.co || 0,
        "BULK_UPDATED_ON": item?.leave_balance_bulk_updated_on || '-'
      }
    });
    this.excelService.exportToExcel(fileToExport, 'Leave-Balance-Template');
  }

  onUpload(event: any) {
    console.log(event);
  }

  onSelect(event: any) {
    const selectedFile = event.files[0];
    const fileReader = new FileReader();
    fileReader.readAsBinaryString(selectedFile);
    fileReader.onload = (event: any) => {
      console.log(event);
      let binaryData = event.target.result;
      let workbook = XLSX.read(binaryData, { type: 'binary' });
      workbook.SheetNames.forEach(sheet => {
        const data = XLSX.utils.sheet_to_json(workbook.Sheets[sheet]);
        this.postData = data;
      });
      // call API
      if (this.postData.length > 0) {
        const postData = { 'action': 'updateBatch', 'leaveBalance': this.postData };
        this.apiSvc.post(MyAppConfig.apiUrl.uploadLeaveData, postData).subscribe({
          next: (response: any) => {
            this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: response.message });
            this.postData = [];
            this.getLeaveBalance();
          },
          error: () => {
            this.showTableDataLoading = false;
            this.postData = [];
          },
          complete: () => {
            this.showTableDataLoading = false;
            this.postData = [];
          }
        })
      }
    }
  }
}
