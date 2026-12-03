import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonService } from '@core/services/common.service';

@Component({
    selector: 'app-leave-container',
    templateUrl: './leave-container.component.html',
    styleUrls: ['./leave-container.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class LeaveContainerComponent implements OnInit {

  constructor(private commonSvc: CommonService) { 
    this.commonSvc.setTitle('Leave');
  }

  ngOnInit(): void {
  }

}
