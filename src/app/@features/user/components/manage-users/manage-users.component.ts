import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { CommonService } from '@core/services/common.service';
import { ApiService } from '@core/services/api.service';
import { AlertMessageService } from '@core/services/alert-message.service';
import { of, Subscription, timer } from 'rxjs';
import { MyAppConfig } from 'src/app/app.config';
import { HttpParams } from '@angular/common/http';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { TableAction, TableColumn } from '@ui-kit/index';
import { PAGINATION_CONFIG } from '@utils/const/common.constant';

@Component({
  selector: 'app-manage-users',
  templateUrl: './manage-users.component.html',
  providers: [ApiService],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ManageUsersComponent implements OnInit {

  public saveUserForm!: UntypedFormGroup;
  public submitted!: boolean;
  public events: any[] = [];
  public userList: any;
  public postData = {};
  subscription !: Subscription;
  loading: boolean = true;
  showTableDataLoading = false;
  searchKeyword: any = '';
  // Pagination Config
  itemPerPage: number = PAGINATION_CONFIG.itemsPerPage;
  currentPageIndex: number = PAGINATION_CONFIG.currentPageIndex;
  first: number = PAGINATION_CONFIG.first;
  totalRecords: number = PAGINATION_CONFIG.totalRecords;
  itemPerPageDropdown: number[] = PAGINATION_CONFIG.pageSizeOptions;
  paginate(event: any) {
    this.itemPerPage = event.rows;
    this.currentPageIndex = event.page;
    this.getUsersList();
  }
  // Pagination Config ends
  expandedRows = {};

  // Data table
  readonly tableCols: TableColumn[] = [
    {
      field: 'user_full_name',
      header: 'Name',
      sortable: true,
      filterable: true,
    },
    {
      field: 'user_email',
      header: 'Email Address',
      sortable: true,
      filterable: true,
    },
    {
      field: 'user_phone',
      header: 'Phone Number',
      sortable: true,
      filterable: true,
      filterType: 'numeric',
    },
    {
      field: 'designation_name',
      header: 'Designation',
      sortable: true,
      filterable: true,
    },
    {
      field: 'department_name',
      header: 'Department',
      sortable: true,
      filterable: true,
    },
    {
      field: 'user_status',
      header: 'Status',
      sortable: true,
      filterable: true,
    }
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
      icon: 'pi pi-chart-bar',
      severity: 'success',
      tooltip: 'Analytics',
      onClick: (row) => this.tableAction(row, 'analytics')
    },
    {
      icon: 'pi pi-trash',
      severity: 'danger',
      tooltip: 'Delete',
      onClick: (row) => this.tableAction(row, 'closeAccount')
    }
  ];

  constructor(
    private apiSvc: ApiService,
    public formBuilder: UntypedFormBuilder,
    private commonSvc: CommonService,
    private alertMessageService: AlertMessageService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {
    this.commonSvc.setTitle('Manage Employees');
  }

  ngOnInit() {
    this.activatedRoute.paramMap.subscribe((param) => {
      this.currentPageIndex = window.history.state?.manageUserPageIndex || 0;
      this.first = this.currentPageIndex * this.itemPerPage;
      this.getUsersList();
    })

  }

  getUsersList() {
    let queryParams = new HttpParams();
    queryParams = queryParams.append('perPage', String(this.itemPerPage));
    queryParams = queryParams.append('page', String(this.currentPageIndex));
    if (this.searchKeyword.trim()) {
      queryParams = queryParams.append('keywords', this.searchKeyword.trim());
    }
    let options = { params: queryParams };
    this.showTableDataLoading = true;
    this.apiSvc.get(MyAppConfig.apiUrl.getUsers, options).subscribe({
      next: (val: any) => {
        this.totalRecords = val?.data?.num_rows;
        this.userList = val?.data?.data_rows;
        this.loading = false;
        this.showTableDataLoading = false;
      }
    });
  }

  private tableAction(row: unknown, action: string): void {
    if (typeof row === 'object' && row !== null && 'id' in row) {
      const id = row.id;
      if ((typeof id === 'string' && id.trim().length > 0) ||
          (typeof id === 'number' && Number.isFinite(id))) {
        switch (action) {
          case 'view':
            this.redirectToProfile(id);
            break;
          case 'edit':
            this.editUserProfile(id);
            break;
          case 'analytics':
            this.navigateToAnalytics(id);
            break;
          case 'closeAccount':
            this.closeUserAccount(id);
            break;
        }
        return;
      }
    }
    this.alertMessageService.setAlert({
      severity: 'error',
      summary: 'Error',
      detail: 'Cannot open this employee because the employee ID is missing.'
    });
  }

  redirectToProfile(id: string | number) {
    const navigationExtras: NavigationExtras = {
      state: { manageUserPageIndex: this.currentPageIndex },
    };
    void this.router.navigate(['/emp/view-emp-profile', id], navigationExtras);
  }

  editUserProfile(id: string | number) {
    const navigationExtras: NavigationExtras = {
      state: { manageUserPageIndex: this.currentPageIndex },
    };
    void this.router.navigate(['/emp/edit', id], navigationExtras);
  }

  closeUserAccount(id: string | number) {
    const navigationExtras: NavigationExtras = {
      state: { manageUserPageIndex: this.currentPageIndex, closeUserAccount: true },
    };
    void this.router.navigate(['/emp/edit', id], navigationExtras);
  }

  getSearchKeyword(str: string) {
    this.searchKeyword = str;
    this.resetPagination();
    this.getUsersList();
  }

  resetPagination() {
    this.currentPageIndex = 0;
    this.totalRecords = 0;
    this.itemPerPage = 10;
    this.first = 0;
  }

  navigateToAddUser() {
    const navigationExtras: NavigationExtras = {
      state: { manageUserPageIndex: this.currentPageIndex },
    };
    this.router.navigate(['/emp/add'], navigationExtras);
  }

  navigateToAnalytics(id: number | string) {
    const navigationExtras: NavigationExtras = {
      state: { manageUserPageIndex: this.currentPageIndex },
    };
    this.router.navigate(['/dashboard/analytics/emp/' + id], navigationExtras);
  }

}
