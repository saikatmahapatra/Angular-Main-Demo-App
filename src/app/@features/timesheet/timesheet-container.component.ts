import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonService } from '@core/services/common.service';

@Component({
    selector: 'app-timesheet-container',
    templateUrl: './timesheet-container.component.html',
    styleUrls: ['./timesheet-container.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class TimesheetContainerComponent implements OnInit {

  constructor(private commonSvc: CommonService) { 
    this.commonSvc.setTitle('Timesheet');
  }

  ngOnInit(): void {
  }

}
