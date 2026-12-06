import { HttpParams } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { UntypedFormBuilder, Validators } from '@angular/forms';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { FormValidationService } from '@core/services/form-validation.service';
import { MyAppConfig } from 'src/app/app.config';

@Component({
    selector: 'app-master-data',
    templateUrl: './master-data.component.html',
    styleUrls: ['./master-data.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class MasterDataComponent {
  dataRow: any;
  masterTypeDropdown: any = ['city','state','country','employment_type','leave_type','family_relationship','asset_type','company','department','designation','degree','institute','qualification','specialization','cms_type','event_type','security_question','site_config','workspace_solution','work_location','work_zone','bank','leave_reason','project_type'];
  masterTypeOptions: Array<{ id: string; name: string }> = this.masterTypeDropdown.map((item: string) => ({
    id: item,
    name: item
  }));
  selectedMasterType = '';
  // Pagination Config
  currentPageIndex: number = 0;
  first: number = 0;
  totalRecords: number = 0;
  itemPerPage: number = 30;
  itemPerPageDropdown = [10, 20, 30, 50, 100, 150, 200];
  paginate(event: any) {
    this.itemPerPage = event.rows;
    this.currentPageIndex = event.page;
    this.getMasterData();
  }
  // Pagination Config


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
  formTitle = "Add Master Data";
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

  // editItem(data: any) {
  //   if (data.id) {
  //     this.mode = 'update';
  //     this.formTitle = "Edit Holiday";
  //     this.buttonText = "Update";
  //     this.myForm.patchValue({
  //       id: data?.id,
  //       action: 'edit',
  //       date: new Date(data?.holiday_date),
  //       occasion: data?.holiday_description,
  //       type: data?.holiday_type
  //     });
  //   }
  // }

  // deleteItem(data: any) {
  //   let queryParams = new HttpParams();
  //   if (data.id) {
  //     queryParams = queryParams.append('id', data.id);
  //   }
  //   let options = {};
  //   options = { params: queryParams };
  //   this.apiSvc.delete(MyAppConfig.apiUrl.deleteHoliday, options).subscribe({
  //     next: (response: any) => {
  //       this.setAddMode();
  //       this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: response.message });
  //       this.getMasterData();
  //     }
  //   });
  // }

  onSubmit() {
    this.submitted = true;
    this.loading = true;
    if (this.myForm.valid && this.myForm.get('action')?.value === 'add') {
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
      this.apiSvc.put(MyAppConfig.apiUrl.updateHoliday, this.myForm.value).subscribe({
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
    this.formTitle = "Add Master Data";
    this.buttonText = "Submit";
    this.mode = 'add';
    this.resetForm();
  }

  resetForm() {
    this.myForm.reset({
      id: null,
      action: 'add',
      masterKey: '',
      masterValue: '',
      masterCode: '',
      masterStatus: '',
    });
  }
}
