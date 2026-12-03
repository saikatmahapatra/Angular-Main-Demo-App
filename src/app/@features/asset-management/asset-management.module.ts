import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AssetManagementRoutingModule } from './asset-management-routing.module';
import { AssetManagementContainerComponent } from './asset-management-container.component';
import { AddEditAssetsComponent } from './components/add-edit-assets/add-edit-assets.component';
import { ManageAssetsComponent } from './components/manage-assets/manage-assets.component';
import { AssignAssetsComponent } from './components/assign-assets/assign-assets.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '@shared/shared.module';
import { UiKitModule } from '@ui-kit/ui-kit.module';


@NgModule({
  declarations: [
    AssetManagementContainerComponent,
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

