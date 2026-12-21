import { HttpParams } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Route, Router } from '@angular/router';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { PAGINATION_CONFIG } from '@utils/const/common.constant';
import { MyAppConfig } from 'src/app/app.config';

@Component({
  selector: 'app-manage-project',
  templateUrl: './manage-project.component.html',
  styleUrls: ['./manage-project.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ManageProjectComponent implements OnInit {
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
    this.getProjects();
  }
  // Pagination Config ends

  constructor(
    private commonSvc: CommonService,
    public apiSvc: ApiService,
    private alertMessageService: AlertMessageService,
    private router: Router) {
    this.commonSvc.setTitle('Manage Projects');
  }

  ngOnInit(): void {
    this.getProjects();
  }

  getProjects() {
    let params = new HttpParams();
    params = params.append('perPage', String(this.itemPerPage));
    params = params.append('page', String(this.currentPageIndex));
    this.showTableDataLoading = true;
    this.apiSvc.get(MyAppConfig.apiUrl.getProject, { params: params }).subscribe((response: any) => {
      this.totalRecords = response?.data['num_rows'];
      this.dataRow = response?.data['data_rows'];
      this.showTableDataLoading = false;
    });
  }

  editItem(data: any) {
    this.router.navigate(['/project/edit-project', data.id]);
  }

  redirectPage(data: any) {
    this.router.navigate(['/dashboard/analytics/project/', data.id]);
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  // deleteItem(data: any) {
  //   let queryParams = new HttpParams();
  //   if (data?.id) {
  //     queryParams = queryParams.append('id', data?.id);
  //   }
  //   let options = {};
  //   options = { params: queryParams };
  //   this.apiSvc.delete(MyAppConfig.apiUrl.deleteProject, options).subscribe((response: any) => {
  //     this.alertMessageService.setAlert({ severity: 'success', summary: 'Success', detail: response.message });
  //     this.getProjects();
  //   });
  // }

}
