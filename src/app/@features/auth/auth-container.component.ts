import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MyAppConfig } from 'src/app/app.config';
import { CommonService } from '@core/services/common.service';

@Component({
  selector: 'app-auth-container',
  templateUrl: './auth-container.component.html',
  styleUrls: ['./auth-container.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class AuthContainerComponent {
  productName = MyAppConfig.productName;
  constructor(private commonSvc: CommonService) {
    this.commonSvc.setTitle('Auth');
  }

}
