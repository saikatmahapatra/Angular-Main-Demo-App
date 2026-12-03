import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonService } from '@core/services/common.service';

@Component({
    selector: 'app-project-container',
    templateUrl: './project-container.component.html',
    styleUrls: ['./project-container.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ProjectContainerComponent implements OnInit {

  constructor(private commonSvc: CommonService,) { 
    this.commonSvc.setTitle('Project');
  }

  ngOnInit(): void {
  }

}
