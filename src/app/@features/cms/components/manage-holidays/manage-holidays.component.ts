import { HttpParams } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { UntypedFormBuilder, Validators } from '@angular/forms';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { FormValidationService } from '@core/services/form-validation.service';
import { MyAppConfig } from 'src/app/app.config';
import { TableColumn, TableAction } from '@ui-kit/table/table.component';
import { PAGINATION_CONFIG } from '@utils/const/common.constant';

@Component({
  selector: 'app-manage-holidays',
  templateUrl: './manage-holidays.component.html',
  styleUrls: ['./manage-holidays.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ManageHolidaysComponent implements OnInit {

  startYear: number = 2019;
  endYear: number = new Date().getFullYear() + 1;
  dataRow: any;
  selectedYear: number = new Date().getFullYear();
  yearList: Array<{ id: number; name: number }> = [];
  holidayTypeList = [
    { id: 'C', name: 'Mandatory' },
    { id: 'O', name: 'Optional' }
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
    this.getHolidays();
  }
  // Pagination Config ends


  myForm = this.fb.group({
    id: [null],
    action: ['add'],
    date: ['', [Validators.required]],
    occasion: ['', [Validators.required, this.validator.notEmpty]],
    type: ['', [Validators.required]]
  });
  submitted = false;
  loading = false;
  mode = 'add';
  formTitle = "Add New Holiday";
  buttonText = "Submit";
  showTableDataLoading = false;

  // Data table
  readonly tableCols: TableColumn[] = [
    {
      field: 'holiday_date',
      header: 'Date',
      sortable: true,
      filterable: true,
    },
    {
      field: 'holiday_description',
      header: 'Description',
      sortable: true,
      filterable: true,
    },
    {
      field: 'holiday_type',
      header: 'Type',
      sortable: true,
      filterable: true,
      displayFormatter: (value: unknown) => {
        if (value === 'C') {
          return 'Mandatory';
        } else if (value === 'O') {
          return 'Optional';
        } else {
          return value as string;
        }
      }
    }
  ];

  readonly tableActions: TableAction[] = [
    {
      icon: 'pi pi-pencil',
      severity: 'secondary',
      tooltip: 'Edit',
      onClick: (row) => this.tableAction(row, 'edit')
    },
    {
      icon: 'pi pi-trash',
      severity: 'danger',
      tooltip: 'Delete',
      onClick: (row) => this.tableAction(row, 'delete')
    }
  ];


  constructor(
    private commonSvc: CommonService,
    public apiSvc: ApiService,
    private alertMessageService: AlertMessageService,
    private fb: UntypedFormBuilder,
    private validator: FormValidationService
  ) {
    this.commonSvc.setTitle('Manage Holidays');
  }

  ngOnInit(): void {
    for (let y = this.startYear; y <= this.endYear; y++) {
      this.yearList.push({ id: y, name: y });
    }
    this.getHolidays();
  }

  getHolidays() {
    let params = new HttpParams();
    if (this.selectedYear) {
      params = params.append('year', this.selectedYear)
    }
    params = params.append('perPage', String(this.itemPerPage));
    params = params.append('page', String(this.currentPageIndex));
    this.showTableDataLoading = true;
    this.apiSvc.get(MyAppConfig.apiUrl.getHolidays, { params: params }).subscribe((response: any) => {
      this.totalRecords = response?.data['num_rows'];
      this.dataRow = response?.data['data_rows'];
      this.showTableDataLoading = false;
    });
  }

  tableAction(row: any, action?: string) {
    const rowId = row?.id;
    if (action === 'view') {
    } else if (action === 'edit') {
      this.editItem(row);
    } else {
      this.deleteItem(row);
    }
  }

  yearChange() {
    this.getHolidays();
  }

  editItem(data: any) {
    if (data.id) {
      this.mode = 'update';
      this.formTitle = "Edit Holiday";
      this.buttonText = "Update";
      this.myForm.patchValue({
        id: data?.id,
        action: 'edit',
        date: new Date(data?.holiday_date),
        occasion: data?.holiday_description,
        type: data?.holiday_type
      });
    }
  }

  deleteItem(data: any) {
    let queryParams = new HttpParams();
    if (data.id) {
      queryParams = queryParams.append('id', data.id);
    }
    let options = {};
    options = { params: queryParams };
    this.apiSvc.delete(MyAppConfig.apiUrl.deleteHoliday, options).subscribe({
      next: (response: any) => {
        this.setAddMode();
        this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: response.message });
        this.getHolidays();
      }
    });
  }

  onSubmit() {
    this.submitted = true;
    this.loading = true;
    if (this.myForm.valid && this.myForm.get('action')?.value === 'add') {
      this.apiSvc.post(MyAppConfig.apiUrl.addHoliday, this.myForm.value).subscribe({
        next: (response: any) => {
          this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: response.message }, true);
          this.getHolidays();
          this.setAddMode();
        },
        error: () => { this.loading = false; },
        complete: () => { this.loading = false; }
      });
    }
    else if (this.myForm.valid && this.myForm.get('action')?.value === 'edit' && this.myForm.get('id')?.value) {
      this.apiSvc.put(MyAppConfig.apiUrl.updateHoliday, this.myForm.value).subscribe({
        next: (response: any) => {
          this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: response.message }, true);
          this.getHolidays();
          this.setAddMode();
        },
        error: () => { this.loading = false; },
        complete: () => { this.loading = false; }
      });
    }
    else {
      this.loading = false;
      this.validator.validateAllFormFields(this.myForm);
    }

  }

  setAddMode() {
    this.formTitle = "Add New Holiday";
    this.buttonText = "Submit";
    this.mode = 'add';
    this.resetForm();
  }

  resetForm() {
    this.myForm.reset({
      id: null,
      action: 'add',
      date: '',
      occasion: '',
      type: ''
    });
  }

}
