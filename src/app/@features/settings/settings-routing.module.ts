import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SettingsContainerComponent } from './settings-container.component';
import { SiteSettingsComponent } from './components/site-settings/site-settings.component';
import { MasterDataComponent } from './components/master-data/master-data.component';
import { SrbacComponent } from './components/srbac/srbac.component';

const routes: Routes = [
  {
    path: '', component: SettingsContainerComponent,
    children: [
      { path: '', component: SiteSettingsComponent },
      { path: 'master-data', component: MasterDataComponent },
      { path: 'srbac', component: SrbacComponent }
    ]
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingsRoutingModule { }

