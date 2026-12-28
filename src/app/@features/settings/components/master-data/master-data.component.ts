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
  selector: 'app-master-data',
  templateUrl: './master-data.component.html',
  styleUrls: ['./master-data.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class MasterDataComponent {
  dataRow: any;
  masterTypeDropdown: any = ['city', 'state', 'country', 'employment_type', 'leave_type', 'family_relationship', 'asset_type', 'company', 'department', 'designation', 'degree', 'institute', 'qualification', 'specialization', 'cms_type', 'event_type', 'security_question', 'site_config', 'workspace_solution', 'work_location', 'work_zone', 'bank', 'leave_reason', 'project_type'];
  masterTypeOptions: Array<{ id: string; name: string }> = this.masterTypeDropdown.map((item: string) => ({
    id: item,
    name: item
  }));
  selectedMasterType = '';
  // Pagination Config
  itemPerPage: number = PAGINATION_CONFIG.itemsPerPage;
  currentPageIndex: number = PAGINATION_CONFIG.currentPageIndex;
  first: number = PAGINATION_CONFIG.first;
  totalRecords: number = PAGINATION_CONFIG.totalRecords;
  itemPerPageDropdown: number[] = PAGINATION_CONFIG.pageSizeOptions;
  paginate(event: any) {
    this.itemPerPage = event.rows;
    this.currentPageIndex = event.page;
    this.getMasterData();
  }
  // Pagination Config ends

  // Data table
  readonly tableCols: TableColumn[] = [
    {
      field: 'master_type',
      header: 'Type',
      sortable: true,
      filterable: true,
    },
    {
      field: 'master_value',
      header: 'Value',
      sortable: true,
      filterable: true,
    },
    {
      field: 'master_code',
      header: 'Code',
      sortable: true,
      filterable: true,
    },
    {
      field: 'master_status',
      header: 'Status',
      sortable: true,
      filterable: true
    },
    {
      field: 'master_created_by',
      header: 'Created By',
      sortable: true,
      filterable: true
    },
    {
      field: 'master_created_on',
      header: 'Created At',
      sortable: true,
      filterable: true
    },
    {
      field: 'master_updated_on',
      header: 'Updated At',
      sortable: true,
      filterable: true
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


  myForm = this.fb.group({
    id: [null],
    action: ['add'],
    masterType: ['', [Validators.required]],
    masterValue: ['', [Validators.required, this.validator.notEmpty]],
    masterCode: ['', [this.validator.alphaNumericWithoutSpace]],
    masterStatus: ['Y', [Validators.required]],
    newMasterType: [null]
  });
  DataStatus: Array<any> = [
    { id: 'Y', name: 'Active' },
    { id: 'N', name: 'Inactive' }
  ];
  submitted = false;
  loading = false;
  mode = 'add';
  formTitle = "Add New Master Data";
  buttonText = "Submit";
  showTableDataLoading = false;

  constructor(
    private commonSvc: CommonService,
    public apiSvc: ApiService,
    private alertMessageService: AlertMessageService,
    private fb: UntypedFormBuilder,
    private validator: FormValidationService
  ) {
    this.commonSvc.setTitle('Master Data');
  }

  ngOnInit(): void {
    this.addNewMetaTypeValidator();
    //this.getFormData();
    this.getMasterData();
  }

  // getFormData() {
  //   this.apiSvc.get(MyAppConfig.apiUrl.getMasterDataType).subscribe((val: any) => {
  //     this.metaTypeDropdown = val?.data?.metaType || [];
  //   });
  // }

  addNewMetaTypeValidator() {
    const dep = this.myForm.controls['masterType'];
    const field = this.myForm.controls['newMasterType'];
    dep?.valueChanges.subscribe((val) => {
      if (val === '-1') {
        field.setValidators([Validators.required, this.validator.notEmpty]);
      } else {
        field.removeValidators([Validators.required, this.validator.notEmpty]);
        field.setValue(null);
        field.setErrors(null);
      }
    });
    field.updateValueAndValidity();
  }

  getMasterData() {
    let params = new HttpParams();
    if (this.selectedMasterType) {
      params = params.append('selectedMasterType', this.selectedMasterType)
    }
    params = params.append('perPage', String(this.itemPerPage));
    params = params.append('page', String(this.currentPageIndex));
    this.showTableDataLoading = true;
    this.apiSvc.get(MyAppConfig.apiUrl.getMasterData, { params: params }).subscribe((response: any) => {
      this.totalRecords = response?.data['num_rows'];
      this.dataRow = response?.data['data_rows'];
      this.showTableDataLoading = false;
    });
  }

  metaKeyChange() {
    this.currentPageIndex = 0;
    this.first = 0;
    this.totalRecords = 0;
    this.itemPerPage = 30;
    this.getMasterData();
  }

  tableAction(row: any, action: string) {
    if (action === 'edit') {
      this.editItem(row);
    } else if (action === 'delete') {
      this.deleteItem(row);
    }
  }

  editItem(row: any) {
    if (row.id) {
      this.mode = 'update';
      this.formTitle = "Edit Master Data";
      this.buttonText = "Update";
      this.myForm.patchValue({
        id: row?.id,
        action: 'edit',
        masterType: row?.master_type,
        masterValue: row?.master_value,
        masterCode: row?.master_code,
        masterStatus: row?.master_status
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
    this.apiSvc.delete(MyAppConfig.apiUrl.deleteMasterData, options).subscribe({
      next: (response: any) => {
        this.setAddMode();
        this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: response.message });
        this.getMasterData();
      }
    });
  }

  onSubmit() {
    this.submitted = true;
    if (this.myForm.valid && this.myForm.get('action')?.value === 'add') {
      this.loading = true;
      this.apiSvc.post(MyAppConfig.apiUrl.addMasterData, this.myForm.value).subscribe({
        next: (response: any) => {
          this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: response.message }, true);
          this.getMasterData();
          this.setAddMode();
        },
        error: () => { this.loading = false; },
        complete: () => { this.loading = false; }
      });
    }
    else if (this.myForm.valid && this.myForm.get('action')?.value === 'edit' && this.myForm.get('id')?.value) {
      this.loading = true;
      this.apiSvc.put(MyAppConfig.apiUrl.updateMasterData, this.myForm.value).subscribe({
        next: (response: any) => {
          this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: response.message }, true);
          this.getMasterData();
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
    this.formTitle = "Add New Master Data";
    this.buttonText = "Submit";
    this.mode = 'add';
    this.resetForm();
  }

  resetForm() {
    this.myForm.reset({
      id: null,
      action: 'add',
      masterType: '',
      masterValue: '',
      masterCode: '',
      masterStatus: '',
    });
  }
}
