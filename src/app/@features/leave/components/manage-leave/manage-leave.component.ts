import { DatePipe } from '@angular/common';
import { HttpParams } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy, inject, LOCALE_ID } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, NavigationExtras, Router } from '@angular/router';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { FormValidationService } from '@core/services/form-validation.service';
import { TableAction, TableColumn } from '@ui-kit/index';
import { PAGINATION_CONFIG } from '@utils/const/common.constant';
import { MyAppConfig } from 'src/app/app.config';

@Component({
  selector: 'app-manage-leave',
  templateUrl: './manage-leave.component.html',
  styleUrls: ['./manage-leave.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ManageLeaveComponent implements OnInit {
  private readonly datePipe = new DatePipe(inject(LOCALE_ID));
  title = 'Manage Leave Applications';
  helpInfoMessage = '';
  isManagePage = true;
  isHistoryPage = false;
  isLeaveToApprovePage = false;
  dataRow = [];
  loading = false;
  submitted = false;
  showTableDataLoading = false;
  readonly tableCols: TableColumn[] = [
    { field: 'leave_created_on', header: 'Date', sortable: true,
      displayFormatter: value => this.formatDate(value) },
    { field: 'leave_req_id', header: 'App. No', sortable: true },
    { field: 'user_id', header: 'Applicant', sortable: true,
      displayFormatter: (_value, row) => String(row['user_full_name'] ?? '') },
    { field: 'leave_from_date', header: 'Leave Date', sortable: true,
      displayFormatter: (value, row) => `${this.formatDate(value)} - ${this.formatDate(row['leave_to_date'])}` },
    { field: 'leave_type', header: 'Type', sortable: false,
      displayFormatter: (value, row) => `${value ?? ''}-${row['leave_term'] ?? ''}` },
    { field: 'supervisor_approver_name', header: 'Workflow Approval Status', sortable: false,
      displayFormatter: (_value, row) => this.formatWorkflow(row) },
    { field: 'leave_status', header: 'Status', sortable: false,
      displayFormatter: value => typeof value === 'string' ? this.getStatusText(value)?.text ?? '' : '' }
  ];
  readonly tableActions: TableAction[] = [{
    icon: 'pi pi-info-circle',
    tooltip: 'View details',
    onClick: row => this.viewDetails(row)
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
    this.getLeaveData();
  }
  // Pagination Config ends
  fromDate = new Date();
  toDate = new Date()
  searchForm = this.fb.group({
    empInfo: [''],
    leaveStatus: [''],
    action: ['search'],
    pageName: ['manage']
  });

  leaveStatus: any[] = [
    { value: 'B', text: 'Submitted', cssClass: 'bg-primary', textClass: 'text-primary' },
    { value: 'O', text: 'In Review', cssClass: 'bg-info', textClass: 'text-info' },
    { value: 'A', text: 'Approved', cssClass: 'bg-success', textClass: 'text-success' },
    { value: 'R', text: 'Rejected', cssClass: 'bg-danger', textClass: 'text-danger' },
    //{ value: 'P', text: 'Pending', cssClass: 'bg-primary', textClass: 'text-secondary' },
    { value: 'C', text: 'Cancelled', cssClass: 'bg-warning', textClass: 'text-warning' },
    { value: 'X', text: 'Cancel Requested', cssClass: 'bg-warning', textClass: 'text-warning' }
  ];

  constructor(
    private commonSvc: CommonService,
    private fb: FormBuilder,
    private alertMessageService: AlertMessageService,
    private router: Router,
    private validator: FormValidationService,
    private apiSvc: ApiService,
    private activatedRoute: ActivatedRoute
  ) {
    if (this.router.url == '/leave/history') {
      this.title = 'Leave History';
      this.helpInfoMessage = '';
      this.isManagePage = false;
      this.isHistoryPage = true;
      this.isLeaveToApprovePage = false;
      this.searchForm.controls['pageName'].setValue('viewHistory');
    }
    if (this.router.url == '/leave/requests-to-approve') {
      this.title = 'Manage Leave Workflow';
      this.helpInfoMessage = 'You can view submitted leave applications in this page depending on whether you are an L1 or L2 workflow approver. This page by default shows leave applications for which your review action is still pending. By choosing a leave status, you can search all leave applications as well.';
      this.isManagePage = false;
      this.isHistoryPage = false;
      this.isLeaveToApprovePage = true;
      this.searchForm.controls['pageName'].setValue('leaveRequestsToApprove');
      this.leaveStatus.unshift({ value: 'PR', text: 'Pending Review', cssClass: 'bg-primary', textClass: 'text-secondary' });
      this.searchForm.controls['leaveStatus'].setValue('PR');
    }
    this.commonSvc.setTitle(this.title);

  }

  ngOnInit(): void {

    this.activatedRoute.paramMap.subscribe((param) => {
      this.currentPageIndex = window.history.state?.leaveManagerPageIndex || 0;
      this.first = this.currentPageIndex * this.itemPerPage;
      this.getLeaveData();
    })
  }

  onSubmit() {
    this.submitted = true;
    this.loading = true;
    if (this.searchForm.valid) {
      this.currentPageIndex = 0;
      this.totalRecords = 0;
      this.getLeaveData();
    } else {
      this.loading = false;
      this.validator.validateAllFormFields(this.searchForm);
    }
  }

  getLeaveData() {
    let params = new HttpParams();
    params = params.append('perPage', String(this.itemPerPage));
    params = params.append('page', String(this.currentPageIndex));
    this.showTableDataLoading = true;
    this.apiSvc.post(MyAppConfig.apiUrl.getLeaves, this.searchForm.value, { params: params }).subscribe({
      next: (response: any) => {
        //console.log(response);
        this.loading = false;
        this.showTableDataLoading = false;
        this.dataRow = response?.data?.data_rows || [];
        this.totalRecords = response?.data?.num_rows || 0;
      },
      error: () => {
        this.loading = false;
        this.showTableDataLoading = false;
      },
      complete: () => {
        this.loading = false;
        this.showTableDataLoading = false;
      }
    })
  }

  getStatusText(statusChar: string) {
    let obj = this.leaveStatus.find(o => o.value === statusChar);
    return obj;
  }

  private formatDate(value: unknown): string {
    if (value === null || value === undefined || value === '') return '';
    if (typeof value !== 'string' && typeof value !== 'number' && !(value instanceof Date)) {
      throw new TypeError('Invalid leave date');
    }
    return this.datePipe.transform(value, 'dd/MM/yyyy') ?? '';
  }

  private formatWorkflow(row: Record<string, unknown>): string {
    const statuses = new Map([
      ['P', 'Pending'], ['A', 'Approved'], ['R', 'Rejected'], ['C', 'Cancelled'], ['V', 'Verified']
    ]);
    const formatApprover = (name: unknown, status: unknown, allowVerified: boolean): string => {
      const label = typeof status === 'string' && (allowVerified || status !== 'V') ? statuses.get(status) : undefined;
      return [name == null ? '' : String(name), label].filter(Boolean).join(' - ');
    };
    const supervisor = formatApprover(row['supervisor_approver_name'], row['supervisor_approver_status'], true);
    if (row['supervisor_approver_id'] === row['director_approver_id']) return supervisor;
    const director = formatApprover(row['director_approver_name'], row['director_approver_status'], false);
    return `${supervisor} -> ${director}`;
  }

  viewDetails(leave: any) {
    const navigationExtras: NavigationExtras = {
      state: { fromPage: this.router.url, lmCurrentPageIndex: this.currentPageIndex },
    };
    if (this.isManagePage || this.isLeaveToApprovePage) {
      this.router.navigate(['/leave/details', leave.id], navigationExtras);
    }
    if (this.isHistoryPage) {
      this.router.navigate(['/leave/history-details', leave.id], navigationExtras);
    }

  }

  clearForm() {
    this.searchForm.controls['empInfo'].setValue('');
    this.searchForm.controls['leaveStatus'].setValue('');
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

}
