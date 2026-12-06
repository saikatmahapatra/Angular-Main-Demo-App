import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SettingsRoutingModule } from './settings-routing.module';
import { SettingsContainerComponent } from './settings-container.component';
import { SiteSettingsComponent } from './components/site-settings/site-settings.component';
import { MasterDataComponent } from './components/master-data/master-data.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '@shared/shared.module';
import { SrbacComponent } from './components/srbac/srbac.component';
import { UiKitModule } from '@ui-kit/ui-kit.module';


@NgModule({
  declarations: [
    SettingsContainerComponent,
    SiteSettingsComponent,
    MasterDataComponent,
    SrbacComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    SettingsRoutingModule,
    UiKitModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class SettingsModule { }

