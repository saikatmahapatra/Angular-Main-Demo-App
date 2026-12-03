import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AssetManagementContainerComponent } from './asset-management-container.component';
import { ManageAssetsComponent } from './components/manage-assets/manage-assets.component';
import { AdminGuard } from '@core/guards/admin.guard';
import { AddEditAssetsComponent } from './components/add-edit-assets/add-edit-assets.component';
import { AssignAssetsComponent } from './components/assign-assets/assign-assets.component';

const routes: Routes = [
  {
    path: '', component: AssetManagementContainerComponent,
    children: [
      { path: '', canActivate: [AdminGuard], component: ManageAssetsComponent },
      { path: 'add', canActivate: [AdminGuard], component: AddEditAssetsComponent },
      { path: 'edit/:id', canActivate: [AdminGuard], component: AddEditAssetsComponent},
      { path: 'assign', canActivate: [AdminGuard], component: AssignAssetsComponent }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AssetManagementRoutingModule { }

