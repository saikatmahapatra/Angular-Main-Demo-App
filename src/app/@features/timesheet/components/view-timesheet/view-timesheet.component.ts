import { DatePipe } from '@angular/common';
import { HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Component, OnInit, Input, Output, EventEmitter, ChangeDetectionStrategy, inject, LOCALE_ID } from '@angular/core';
import { ApiService } from '@core/services/api.service';
import { AuthService } from '@core/services/auth.service';
import { MyAppConfig } from 'src/app/app.config';
import { Observable } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertMessageService } from '@core/services/alert-message.service';
import { TableAction, TableColumn } from '@ui-kit/index';

@Component({
    selector: 'app-view-timesheet',
    templateUrl: './view-timesheet.component.html',
    styleUrls: ['./view-timesheet.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ViewTimesheetComponent implements OnInit {
  private readonly datePipe = new DatePipe(inject(LOCALE_ID));

  // timesheetData: any = [];
  // rowData$!: Observable<any[]>;

  @Input() timeSheetLogData: any;
  currentMonth = new Date().getMonth() + 1;
  currentYear = new Date().getFullYear();
  showTableDataLoading = false;

  readonly tableCols: TableColumn[] = [
    {
      field: 'timesheet_date',
      header: 'Date',
      displayFormatter: value => this.formatDate(value)
    },
    { field: 'project_name', header: 'Project' },
    { field: 'task_name', header: 'Task' },
    { field: 'timesheet_hours', header: 'Hours' },
    {
      field: 'timesheet_description',
      header: 'Descr.',
      sortable: false,
      displayFormatter: value => value ? String(value) : '--'
    }
  ];
  readonly tableActions: TableAction[] = [
    {
      icon: 'pi pi-pencil',
      severity: 'secondary',
      tooltip: 'Edit',
      onClick: row => {
        if (!this.disableButtons(row.timesheet_date)) this.editItem(row.id);
      }
    },
    {
      icon: 'pi pi-trash',
      severity: 'danger',
      tooltip: 'Delete',
      onClick: row => {
        if (!this.disableButtons(row.timesheet_date)) this.deleteItem(row.id, row.timesheet_date);
      }
    }
  ];

  @Output() recordDeleted = new EventEmitter<boolean>(false);


  constructor(
    private apiSvc: ApiService,
    private authSvc: AuthService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private alertMessageService: AlertMessageService

  ) { }

  ngOnInit(): void {
    //this.getTimesheetData();
  }

  disableButtons(data: string) {
    const date = data.split('-');
    return !(Number(date[0]) == this.currentYear && Number(date[1]) == this.currentMonth);
  }

  private formatDate(value: unknown): string {
    if (!value) return '';
    if (typeof value !== 'string' && typeof value !== 'number' && !(value instanceof Date)) {
      throw new TypeError('Invalid timesheet date');
    }
    return this.datePipe.transform(value, 'dd/MM/yyyy') ?? '';
  }

  editItem(id: string) {
    this.router.navigate(['timesheet/edit-timesheet', id]);
  }

  deleteItem(id: string, date: string) {
    let queryParams = new HttpParams();
    if (id) {
      queryParams = queryParams.append('id', id);
    }
    if (date) {
      queryParams = queryParams.append('date', date);
    }
    let options = {};
    options = { params: queryParams };
    this.showTableDataLoading = true;
    this.apiSvc.delete(MyAppConfig.apiUrl.deleteTimesheet, options).subscribe({
      next: (response: any) => {
        if (response.status == 'success') {
          this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: response.message });
          this.recordDeleted.emit(true);
          this.showTableDataLoading = false;
        }
      },
      error: (err: HttpErrorResponse) => {
      },
      complete: () => {
      }
    });
  }
}