import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TableColumn, TableAction } from '@ui-kit/table/table.component';
import { PAGINATION_CONFIG } from '@utils/const/common.constant';

@Component({
  selector: 'app-manage-assets',
  templateUrl: './manage-assets.component.html',
  styleUrls: ['./manage-assets.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ManageAssetsComponent {
  dataRow = [];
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
  }
  // Pagination Config ends

  // Data table
  readonly tableCols: TableColumn[] = [
    {
      field: 'asset_oem_serial_no',
      header: 'OEM Serial No',
      sortable: true,
      filterable: true,
    },
    {
      field: 'asset_type',
      header: 'Type',
      sortable: true,
      filterable: true,
    },
    {
      field: 'asset_name',
      header: 'Name',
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
      icon: 'pi pi-trash',
      severity: 'danger',
      tooltip: 'Delete',
      onClick: (row) => this.tableAction(row, 'delete')
    }
  ];

  tableAction(row: any, action?: string) {
    const rowId = row?.id;
    if (action === 'view') {
      console.log('View ID:', rowId);
    } else if (action === 'edit') {
      console.log('Edit ID:', rowId);
    } else {
      console.log('Delete ID:', rowId);
    }
  }
}
