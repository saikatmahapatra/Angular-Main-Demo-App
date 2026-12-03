import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonService } from '@core/services/common.service';

@Component({
    selector: 'app-user-container',
    templateUrl: './user-container.component.html',
    styles: [],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class UserContainerComponent implements OnInit {

  constructor(private commonSvc: CommonService) { 
    this.commonSvc.setTitle('Employee');
    
  }

  ngOnInit() {
  }

}
