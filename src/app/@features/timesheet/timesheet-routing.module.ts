import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TimesheetFormComponent } from './components/timesheet-form/timesheet-form.component';
import { TimesheetContainerComponent } from './timesheet-container.component';
import { EditTimesheetComponent } from './components/edit-timesheet/edit-timesheet.component';
import { TimesheetReportComponent } from './components/timesheet-report/timesheet-report.component';
import { AdminGuard } from '@core/guards/admin.guard';
import { ViewTimesheetComponent } from './components/view-timesheet/view-timesheet.component';
const routes: Routes = [
  {
    path: '', component: TimesheetContainerComponent, children: [
      { path: 'log-work', component: TimesheetFormComponent },
      { path: 'view-logged-work', component: ViewTimesheetComponent },
      { path: 'edit-timesheet/:id', component: EditTimesheetComponent },
      { path: 'report', canActivate: [AdminGuard], component: TimesheetReportComponent },
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TimesheetRoutingModule { }

