import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CmsRoutingModule } from './cms-routing.module';
import { CmsContainerComponent } from './cms-container.component';
import { ManageCmsComponent } from './components/manage-cms/manage-cms.component';
import { AddContentComponent } from './components/add-content/add-content.component';
import { ViewHolidaysComponent } from './components/view-holidays/view-holidays.component';
import { ViewHrPoliciesComponent } from './components/view-hr-policies/view-hr-policies.component';
import { ManageHolidaysComponent } from './components/manage-holidays/manage-holidays.component';
import { EditorModule } from '@tinymce/tinymce-angular';
import { UiKitModule } from '@ui-kit/ui-kit.module';

@NgModule({
  imports: [
    CommonModule,
    CmsRoutingModule,
    SharedModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    UiKitModule,
    EditorModule
  ],
  declarations: [
    CmsContainerComponent,
    ManageCmsComponent,
    AddContentComponent,
    ViewHolidaysComponent,
    ViewHrPoliciesComponent,
    ManageHolidaysComponent
  ]
})
export class CmsModule { }

