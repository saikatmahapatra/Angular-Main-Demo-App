import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule, ReactiveFormsModule, UntypedFormBuilder, Validators } from '@angular/forms';
import { FormValidationService } from '@core/services/form-validation.service';
import { SharedModule } from '@shared/shared.module';
import { UiKitModule } from '@ui-kit/ui-kit.module';
import { TableAction, TableColumn } from '@ui-kit/table/table.component';
import { CommonService } from '@core/services/common.service';
import { AlertMessageService } from '@core/services/alert-message.service';

@Component({
  selector: 'app-ui-kit-demo',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, SharedModule, UiKitModule],
  templateUrl: './ui-kit-demo.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./ui-kit-demo.component.scss']
})
export class UiKitDemoComponent {
  showModal = false;
  showDeleteConfirmation = false;
  deleteConfirmed = false;

  constructor(
    private fb: UntypedFormBuilder,
    private formValidationSvc: FormValidationService,
    private commonSvc: CommonService,
    private alertMessageService: AlertMessageService
  ) {
    this.commonSvc.setTitle('UI Kit - Design System Demo');
  }

  // Form example
  myForm = this.fb.group({
    firstname: ['', [Validators.required, this.formValidationSvc.notEmpty]],
    lastname: ['', [Validators.required, this.formValidationSvc.notEmpty]],
    email: ['', [Validators.required, this.formValidationSvc.validEmail]],
    age: [null as number | null, [Validators.required, Validators.min(18), Validators.max(65)]],
    mobile: ['', [Validators.required, this.formValidationSvc.phoneNumber]],
    bio: ['', [Validators.required, Validators.maxLength(250), this.formValidationSvc.notEmpty]],
    gender: ['', [Validators.required]],
    country: ['', [Validators.required]],
    skills: [[] as string[], [this.formValidationSvc.minLengthArray]],
    termsAccepted: [false, [Validators.requiredTrue]],
    dateRange: [null as Date[] | null, [Validators.required]]
  });

  readonly genderOptions = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'Other', value: 'other' }
  ];

  readonly countryOptions = [
    { label: 'Bangladesh', value: 'bd' },
    { label: 'India', value: 'in' },
    { label: 'United States', value: 'us' },
    { label: 'Germany', value: 'de' }
  ];

  readonly skillOptions = [
    { label: 'Angular', value: 'angular' },
    { label: 'TypeScript', value: 'typescript' },
    { label: 'PrimeNG', value: 'primeng' },
    { label: 'RxJS', value: 'rxjs' }
  ];

  get f() {
    return this.myForm.controls;
  }

  onFormSubmit() {
    if (this.myForm.valid) {
      this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: 'Form submitted successfully' });
      console.log('UI Kit form submitted', this.myForm.value);
      return;
    }

    this.formValidationSvc.validateAllFormFields(this.myForm);
    this.alertMessageService.setAlert({ severity: 'warn', summary: 'Validation', detail: 'Please review the highlighted fields' });
  }
  // Form example ends here

  // Data table
  readonly tableCols: TableColumn[] = [
    {
      field: 'name',
      header: 'Name',
      sortable: true,
      filterable: true,
      //filterMatchMode: 'startsWith',
      //filterPlaceholder: 'Name starts with...'
    },
    {
      field: 'department',
      header: 'Department',
      sortable: true,
      filterable: false,
      filterType: 'text',
      //filterMatchMode: 'contains',
      //filterPlaceholder: 'Search department'
    },
    {
      field: 'location',
      header: 'Location',
      sortable: true,
      filterable: true,
      // filterDisplay: 'row',
      // filterPlaceholder: 'Filter location'
    },
    {
      field: 'dob',
      header: 'Date of Birth',
      sortable: true,
      filterable: true,
      filterType: 'date',
      // filterDisplay: 'row',
      // filterPlaceholder: 'Filter location'
    },
    {
      field: 'salary',
      header: 'Salary',
      sortable: true,
      filterable: true,
      filterType: 'numeric',
      displayFormatter: (value, rowData) => `${value ?? ''} ${String(rowData['currency'] ?? '')}`.trim(),
      // filterMatchMode: 'equals'
    }
  ];

  readonly dataRows = [
    {
      id: 1,
      name: 'Luca Romano',
      department: 'Engineering',
      location: 'Rome',
      dob: '1990-01-01',
      salary: 82000,
      currency: 'EUR',
      projects: [
        { project: 'Atlas', role: 'Lead Engineer', allocation: '70%' },
        { project: 'Apollo', role: 'Reviewer', allocation: '30%' }
      ]
    },
    {
      id: 2,
      name: 'Giulia Conti',
      department: 'Finance',
      location: 'Turin',
      dob: '1988-05-12',
      salary: 76000,
      currency: 'EUR',
      projects: [
        { project: 'Mercury', role: 'Financial Analyst', allocation: '100%' }
      ]
    },
    {
      id: 3,
      name: 'Matteo Bianchi',
      department: 'Product',
      location: 'Naples',
      dob: '1992-09-23',
      salary: 90000,
      currency: 'EUR',
      projects: [
        { project: 'Venus', role: 'Product Manager', allocation: '100%' }
      ]
    },
    {
      id: 4,
      name: 'Chiara Greco',
      department: 'Marketing',
      location: 'Turin',
      dob: '1995-03-15',
      salary: 68000,
      currency: 'EUR',
      projects: []
    },
    {
      id: 5,
      name: 'Davide Ricci',
      department: 'Sales',
      location: 'Florence',
      dob: '1985-07-30',
      salary: 72000,
      currency: 'EUR',
      projects: [
        { project: 'Saturn', role: 'Sales Executive', allocation: '100%' }
      ]
    },
    {
      id: 6,
      name: 'Sofia Gallo',
      department: 'HR',
      location: 'Bologna',
      dob: '1991-11-05',
      salary: 75000,
      currency: 'EUR',
      projects: [
        { project: 'Jupiter', role: 'Marketing Specialist', allocation: '100%' }
      ]
    },
    {
      id: 7,
      name: 'Alessandro Rinaldi',
      department: 'Engineering',
      location: 'Genoa',
      dob: '1989-02-18',
      salary: 88000,
      currency: 'EUR',
      projects: []
    }
  ];

  readonly expandedRowTableColumns: TableColumn[] = [
    { field: 'project', header: 'Project' },
    { field: 'role', header: 'Role' },
    { field: 'allocation', header: 'Allocation' }
  ];

  readonly tableActions: TableAction[] = [
    {
      icon: 'pi pi-eye',
      severity: 'info',
      tooltip: 'View',
      onClick: (row) => this.tableAction(row, 'view')
    },
    {
      icon: 'pi pi-pencil',
      severity: 'success',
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
  // Data table ends here

  // Data visualization chart
  readonly chartData = {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [
      {
        label: 'Revenue',
        backgroundColor: ['#0ea5e9', '#14b8a6', '#f59e0b', '#ef4444'],
        borderColor: '#0f172a',
        data: [45000, 62000, 58000, 79000]
      }
    ]
  };

  readonly chartOptions = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#334155'
        }
      }
    },
    scales: {
      y: {
        ticks: {
          color: '#334155'
        }
      },
      x: {
        ticks: {
          color: '#334155'
        }
      }
    }
  };

  // Data visualization chart ends here

  saveItem() {
    console.log('Item saved!');
  }

  openModal() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  showDemoAlert(type: 'success' | 'info' | 'warn' | 'error' = 'success') {
    switch (type) {
      case 'success':
        this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: 'Operation successful' });
        break;
      case 'info':
        this.alertMessageService.setAlert({ severity: 'info', summary: 'Info', detail: 'Here is some information' });
        break;
      case 'warn':
        this.alertMessageService.setAlert({ severity: 'warn', summary: 'Warning', detail: 'Please be careful' });
        break;
      case 'error':
        this.alertMessageService.setAlert({ severity: 'error', summary: 'Error', detail: 'An error occurred' });
        break;
    }
  }

  tableAction(row: any, action: string) {
    console.log(action, row);
  }
}
