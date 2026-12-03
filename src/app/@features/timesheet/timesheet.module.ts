import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TimesheetRoutingModule } from './timesheet-routing.module';
import { TimesheetContainerComponent } from './timesheet-container.component';
import { TimesheetFormComponent } from './components/timesheet-form/timesheet-form.component';
import { ViewTimesheetComponent } from './components/view-timesheet/view-timesheet.component';
import { SharedModule } from '@shared/shared.module';
import { EditTimesheetComponent } from './components/edit-timesheet/edit-timesheet.component';
import { TimesheetReportComponent } from './components/timesheet-report/timesheet-report.component';
import { UiKitModule } from '@ui-kit/ui-kit.module';
@NgModule({
  declarations: [
    TimesheetContainerComponent,
    TimesheetFormComponent,
    ViewTimesheetComponent,
    EditTimesheetComponent,
    TimesheetReportComponent
  ],
  imports: [
    CommonModule,
    TimesheetRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    UiKitModule
  ]
})
export class TimesheetModule { }

