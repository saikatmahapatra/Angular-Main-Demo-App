import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { forkJoin } from 'rxjs';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { MyAppConfig } from 'src/app/app.config';
import { TableColumn } from '@ui-kit/table/table.component';

@Component({
    selector: 'app-srbac',
    templateUrl: './srbac.component.html',
    styleUrls: ['./srbac.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class SrbacComponent implements OnInit {

  dataRoles: any;
  dataPermissions: any;

  readonly tableCols: TableColumn[] = [
    { field: 'role_name', header: 'Role Name' },
    { field: 'role_status', header: 'Status' }
  ];

  submitted = false;
  loading = false;

  constructor(
    private apiSvc: ApiService,
    private alertMessageService: AlertMessageService,
    private commonSvc: CommonService
  ) {
    this.commonSvc.setTitle('Role Based Access');
  }

  ngOnInit() {
    this.getRolePermissions();
  }

  getRolePermissions() {
    const roleAPI = this.apiSvc.get(MyAppConfig.apiUrl.getRoles);
    //const permissionAPI = this.apiSvc.get(MyAppConfig.apiUrl.getPermissions);
    forkJoin([roleAPI]).subscribe({
      next: (response: any) => {
        if(response[0]) {
          this.dataRoles = response[0]?.data?.data_rows;
        }
        if(response[1]) {
          this.dataPermissions = response[1]?.data?.data_rows;
        }
      },
      error: (response: HttpErrorResponse) => {
        this.loading = false;
      },
      complete: () => { this.loading = false; }

    })
  }
}
