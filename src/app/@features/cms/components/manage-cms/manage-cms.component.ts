import { HttpParams } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { MyAppConfig } from 'src/app/app.config';
import { TableColumn, TableAction } from '@ui-kit/table/table.component';
import { PAGINATION_CONFIG } from '@utils/const/common.constant';
@Component({
  selector: 'app-manage-cms',
  templateUrl: './manage-cms.component.html',
  styleUrls: ['./manage-cms.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ManageCmsComponent implements OnInit {
  dataRow: any;
  showTableDataLoading = false;

  // Pagination Config
  itemPerPage: number = PAGINATION_CONFIG.itemsPerPage;
  currentPageIndex: number = PAGINATION_CONFIG.currentPageIndex;
  first: number = PAGINATION_CONFIG.first;
  totalRecords: number = PAGINATION_CONFIG.totalRecords;
  itemPerPageDropdown: number[] = PAGINATION_CONFIG.pageSizeOptions;
  paginate(event: any) {
    this.itemPerPage = event.rows;
    this.currentPageIndex = event.page;
    this.getContents(this.postType);
  }
  // Pagination Config ends

  postType: any = '';
  contentCategoryList = [
    { id: 'notice', name: 'Notice' },
    { id: 'news', name: 'News' },
    { id: 'policy', name: 'HR Policy' },
    //{id: 'mandatory_holiday', name: 'Mandatory Holiday'},
    //{id: 'optional_holiday', name: 'Optional Holiday'},
  ];

  // Data table
  readonly tableCols: TableColumn[] = [
    {
      field: 'content_title',
      header: 'Title',
      sortable: true,
      filterable: true,
    },
    {
      field: 'content_type',
      header: 'Type',
      sortable: true,
      filterable: true,
    },
    {
      field: 'content_created_on',
      header: 'Created On',
      sortable: true,
      filterable: true,
    },
    {
      field: 'content_status',
      header: 'Status',
      sortable: true,
      filterable: true,
    }
  ];

  readonly tableActions: TableAction[] = [
    // {
    //   icon: 'pi pi-eye',
    //   severity: 'info',
    //   tooltip: 'View',
    //   onClick: (row) => this.tableAction(row, 'view')
    // },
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

  constructor(
    private commonSvc: CommonService,
    public apiSvc: ApiService,
    private router: Router,
    private alertMessageService: AlertMessageService
  ) {
    this.commonSvc.setTitle('CMS');
  }

  ngOnInit(): void {
    this.getContents(this.postType);
  }

  getContents(type?: string) {
    let params = new HttpParams();
    if (type) {
      params = params.append('type', type)
    }
    params = params.append('perPage', String(this.itemPerPage));
    params = params.append('page', String(this.currentPageIndex));
    params = params.append('pageName', 'managePosts');
    this.showTableDataLoading = true;
    this.apiSvc.get(MyAppConfig.apiUrl.getPosts, { params: params }).subscribe((response: any) => {
      this.totalRecords = response?.data['num_rows'];
      this.dataRow = response?.data['data_rows'];
      this.showTableDataLoading = false;
    });
  }

  editPost(data: any) {
    this.router.navigate(['/cms/edit', data.id]);
  }

  deletePost(data: any) {
    let queryParams = new HttpParams();
    if (data.id) {
      queryParams = queryParams.append('id', data.id);
    }
    let options = {};
    options = { params: queryParams };
    this.apiSvc.delete(MyAppConfig.apiUrl.deletePost, options).subscribe((response: any) => {
      this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: response.message });
      this.getContents(this.postType);
    });
  }

  postTypeChange() {
    this.currentPageIndex = 0;
    this.getContents(this.postType);
  }

  tableAction(row: any, action?: string) {
    const rowId = row?.id;
    if (action === 'view') {
      console.log('View details for ID:', rowId);
    } else if (action === 'edit') {
      this.editPost(row);
    } else {
      console.log('Delete details for ID:', rowId);
      this.deletePost(row);
    }
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

}