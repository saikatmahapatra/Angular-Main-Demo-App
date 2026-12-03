import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardContainerComponent } from './dashboard-container.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@shared/shared.module';
import { PostDetailsComponent } from './components/post-details/post-details.component';
import { FullCalendarModule } from '@fullcalendar/angular';
import { AnalyticsComponent } from './components/analytics/analytics.component';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateLangModule } from '../../translate-language.module';
import { DashboardLandingPageComponent } from './components/dashboard-landing-page/dashboard-landing-page.component';
import { UiKitModule } from '@ui-kit/ui-kit.module';

@NgModule({
  declarations: [
    DashboardContainerComponent,
    DashboardLandingPageComponent,
    PostDetailsComponent,
    AnalyticsComponent
  ],
  imports: [
    CommonModule,
    TranslateLangModule,
    SharedModule,
    RouterModule,
    DashboardRoutingModule,
    UiKitModule,
    FullCalendarModule ,
    ReactiveFormsModule,
    FormsModule
  ],
  exports: [
    AnalyticsComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DashboardModule { }

