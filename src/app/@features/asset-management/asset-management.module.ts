import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AssetManagementRoutingModule } from './asset-management-routing.module';
import { AssetManagementLayoutComponent } from './asset-management-layout.component';
import { AddEditAssetsComponent } from './components/add-edit-assets/add-edit-assets.component';
import { ManageAssetsComponent } from './components/manage-assets/manage-assets.component';
import { AssignAssetsComponent } from './components/assign-assets/assign-assets.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '@shared/shared.module';
import { UiKitModule } from '@ui-kit/ui-kit.module';


@NgModule({
  declarations: [
    AssetManagementLayoutComponent,
    AddEditAssetsComponent,
    ManageAssetsComponent,
    AssignAssetsComponent
  ],
  imports: [
    CommonModule,
    AssetManagementRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    UiKitModule
  ]
})
export class AssetManagementModule { }
