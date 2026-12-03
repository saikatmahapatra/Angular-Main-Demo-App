import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@shared/shared.module';
import { AngularDemoRoutingModule } from './app-demo-routing.module';

import { AppDemoContainerComponent } from './app-demo-container.component';
import { HomePageDemoComponent } from './components/home-page-demo/home-page-demo.component';
import { FormDemoComponent } from './components/form-demo/form-demo.component';
import { ChildComponent } from './components/child/child.component';
import { ParentComponent } from './components/parent/parent.component';
import { ButtonQuantityComponent } from './components/button-quantity/button-quantity.component';
import { SumDigitPipePipe } from './pipes/sum-digit-pipe.pipe';
import { ContentCardComponent } from './components/content-card/content-card.component';
import { AgGridModule } from 'ag-grid-angular';
import { AgGridTableExampleComponent } from './components/ag-grid-table-example/ag-grid-table-example.component';
import { TranslationDemoComponent } from './components/translation-demo/translation-demo.component';
//import { KoreAiComponent } from './components/kore-ai/kore-ai.component';
import { TranslateLangModule } from '../../translate-language.module';
import { UiKitModule } from '../../@ui-kit/ui-kit.module';
import { AppDemoService } from './services/app-demo.service';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    SharedModule,
    AngularDemoRoutingModule,
    AgGridModule,
    TranslateLangModule,
    UiKitModule
  ],
  declarations: [
    AppDemoContainerComponent,
    FormDemoComponent,
    HomePageDemoComponent,
    ChildComponent,
    ParentComponent,
    ButtonQuantityComponent,
    SumDigitPipePipe,
    ContentCardComponent,
    AgGridTableExampleComponent,
    TranslationDemoComponent,
    //KoreAiComponent,
  ],
  exports: [
    SumDigitPipePipe
  ],
  providers: [
    AppDemoService
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppDemoModule { }
