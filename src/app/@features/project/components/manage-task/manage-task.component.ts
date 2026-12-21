import { HttpParams } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Route, Router } from '@angular/router';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { TableAction, TableColumn } from '@ui-kit/index';
import { PAGINATION_CONFIG } from '@utils/const/common.constant';
import { MyAppConfig } from 'src/app/app.config';

@Component({
  selector: 'app-manage-task',
  templateUrl: './manage-task.component.html',
  styleUrls: ['./manage-task.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ManageTaskComponent implements OnInit {

  dataRow: any;
  // Pagination Config
  itemPerPage: number = PAGINATION_CONFIG.itemsPerPage;
  currentPageIndex: number = PAGINATION_CONFIG.currentPageIndex;
  first: number = PAGINATION_CONFIG.first;
  totalRecords: number = PAGINATION_CONFIG.totalRecords;
  itemPerPageDropdown: number[] = PAGINATION_CONFIG.pageSizeOptions;
  showTableDataLoading = false;
  readonly tableCols: TableColumn[] = [
    {
      field: 'task_name',
      header: 'Name',
      sortable: true,
      displayFormatter: (value, row) => {
        const name = value == null ? '' : String(value);
        const parent = row['subtask_parent_name'];
        return row['level'] === '2' ? `${parent == null ? '' : String(parent)} > ${name}` : name;
      }
    },
    {
      field: 'task_status',
      header: 'Status',
      sortable: true,
      displayFormatter: value => value === 'Y' ? 'Active' : value === 'N' ? 'Inactive' : ''
    }
  ];
  readonly tableActions: TableAction[] = [{
    icon: 'pi pi-pencil',
    severity: 'secondary',
    tooltip: 'Edit',
    onClick: row => this.editItem(row)
  }];

  paginate(event: any) {
    this.itemPerPage = event.rows;
    this.currentPageIndex = event.page;
    this.first = event.first;
    this.getTasks();
  }
  // Pagination Config

  constructor(
    private commonSvc: CommonService,
    public apiSvc: ApiService,
    private alertMessageService: AlertMessageService,
    private router: Router
  ) {
    this.commonSvc.setTitle('Manage Tasks');
  }

  ngOnInit(): void {
    this.getTasks();
  }

  getTasks() {
    let params = new HttpParams();
    params = params.append('perPage', String(this.itemPerPage));
    params = params.append('page', String(this.currentPageIndex));
    this.showTableDataLoading = true;
    this.apiSvc.get(MyAppConfig.apiUrl.getTask, { params: params }).subscribe((response: any) => {
      this.totalRecords = response?.data['num_rows'];
      this.dataRow = response?.data['data_rows'];
      this.showTableDataLoading = false;
    });
  }

  editItem(data: any) {
    this.router.navigate(['/project/edit-task', data.id]);
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  // deleteItem(data: any) {
  //   let queryParams = new HttpParams();
  //   if (data.id) {
  //     queryParams = queryParams.append('id', data.id);
  //   }
  //   let options = {};
  //   options = { params: queryParams };
  //   this.apiSvc.delete(MyAppConfig.apiUrl.deleteProject, options).subscribe((response: any) => {
  //     this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: response.message });
  //     this.getTasks();
  //   });
  // }

}
