import { HttpParams } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { AlertMessageService } from '@core/services/alert-message.service';
import { ApiService } from '@core/services/api.service';
import { CommonService } from '@core/services/common.service';
import { TableColumn } from '@ui-kit/table/table.component';
import { MyAppConfig } from 'src/app/app.config';

@Component({
  selector: 'app-view-holidays',
  templateUrl: './view-holidays.component.html',
  styleUrls: ['./view-holidays.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ViewHolidaysComponent implements OnInit {
  startYear: number = 2019;
  endYear: number = new Date().getFullYear() + 1;
  dataRow: any;
  selectedYear: number = new Date().getFullYear();
  yearList: Array<{ id: number; name: number }> = [];
  // Pagination Config
  currentPageIndex: number = 0;
  first: number = 0;
  totalRecords: number = 0;
  itemPerPage: number = 30;
  itemPerPageDropdown = [10, 20, 30, 50, 100, 150, 200];
  paginate(event: any) {
    this.itemPerPage = event.rows;
    this.currentPageIndex = event.page;
    this.getHolidays();
  }
  // Pagination Config
  showTableDataLoading = false;

  // Data table
  readonly tableCols: TableColumn[] = [
    {
      field: 'holiday_date',
      header: 'Date',
      sortable: true,
      filterable: true,
    },
    {
      field: 'holiday_description',
      header: 'Description',
      sortable: true,
      filterable: true,
    },
    {
      field: 'holiday_type',
      header: 'Type',
      sortable: true,
      filterable: true,
      displayFormatter: (value: unknown) => {
        if (value === 'C') {
          return 'Mandatory';
        } else if (value === 'O') {
          return 'Optional';
        } else {
          return value as string;
        }
      }
    }
  ];

  constructor(
    private commonSvc: CommonService,
    public apiSvc: ApiService,
    private alertMessageService: AlertMessageService
  ) {
    this.commonSvc.setTitle('Holidays');
  }

  ngOnInit(): void {
    for (let y = this.startYear; y <= this.endYear; y++) {
      this.yearList.push({ id: y, name: y });
    }
    this.getHolidays();
  }

  getHolidays() {
    let params = new HttpParams();
    if (this.selectedYear) {
      params = params.append('year', this.selectedYear)
    }
    params = params.append('perPage', String(this.itemPerPage));
    params = params.append('page', String(this.currentPageIndex));
    this.showTableDataLoading = true;
    this.apiSvc.get(MyAppConfig.apiUrl.getHolidays, { params: params }).subscribe((response: any) => {
      this.totalRecords = response?.data['num_rows'];
      this.dataRow = response?.data['data_rows'];
      this.showTableDataLoading = false;
    });
  }

  yearChange() {
    this.getHolidays();
  }
}
