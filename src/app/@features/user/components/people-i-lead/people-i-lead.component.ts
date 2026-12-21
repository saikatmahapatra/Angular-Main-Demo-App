import { HttpParams } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { TableColumn } from '@ui-kit/table/table.component';
import { PAGINATION_CONFIG } from '@utils/const/common.constant';
import { MyAppConfig } from 'src/app/app.config';

@Component({
  selector: 'app-people-i-lead',
  templateUrl: './people-i-lead.component.html',
  styleUrls: ['./people-i-lead.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class PeopleILeadComponent implements OnInit {
  // Pagination Config
  itemPerPage: number = PAGINATION_CONFIG.itemsPerPage;
  currentPageIndex: number = PAGINATION_CONFIG.currentPageIndex;
  first: number = PAGINATION_CONFIG.first;
  totalRecords: number = PAGINATION_CONFIG.totalRecords;
  itemPerPageDropdown: number[] = PAGINATION_CONFIG.pageSizeOptions;
  userList: any = [];
  readonly tableCols: TableColumn[] = [
    { field: 'user_full_name', header: 'Name', sortable: true },
    { field: 'user_email', header: 'Email', sortable: true },
    { field: 'user_phone', header: 'Phone', sortable: true },
    { field: 'designation_name', header: 'Designation', sortable: true }
  ];
  loading: boolean = false;
  showTableDataLoading = false;
  paginate(event: any) {
    this.itemPerPage = event.rows;
    this.currentPageIndex = event.page;
    this.first = event.first;
    this.getUsersList();
  }
  // Pagination Config

  constructor(
    private apiSvc: ApiService,
    private commonSvc: CommonService
  ) {
    this.commonSvc.setTitle('My Reportees');
  }

  ngOnInit(): void {
    this.getUsersList();
  }

  getUsersList() {
    let params = new HttpParams();
    params = params.append('perPage', String(this.itemPerPage));
    params = params.append('page', String(this.currentPageIndex));
    this.showTableDataLoading = true;
    this.apiSvc.get(MyAppConfig.apiUrl.getReportees, { params: params }).subscribe({
      next: (val: any) => {
        this.totalRecords = val?.data?.num_rows;
        this.userList = val?.data?.data_rows;
        this.loading = false;
        this.showTableDataLoading = false;
      }
    });
  }

}
