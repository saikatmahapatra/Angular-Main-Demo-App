import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonService } from '@core/services/common.service';

@Component({
    selector: 'app-cms-container',
    templateUrl: './cms-container.component.html',
    styleUrls: ['./cms-container.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class CmsContainerComponent implements OnInit {

  constructor(private commonSvc: CommonService) { 
    this.commonSvc.setTitle('CMS');
    
  }

  ngOnInit(): void {
  }

}
