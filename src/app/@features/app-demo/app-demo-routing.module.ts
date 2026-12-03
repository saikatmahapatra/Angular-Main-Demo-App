import { NgModule } from '@angular/core';
import { Routes, RouterModule, ActivatedRoute, ParamMap } from '@angular/router';
// import ActivateRoute, ParamMap for query string related things
import { AppDemoContainerComponent } from './app-demo-container.component';
import { FormDemoComponent } from './components/form-demo/form-demo.component';
import { HomePageDemoComponent } from './components/home-page-demo/home-page-demo.component';
import { ChildComponent } from './components/child/child.component';
import { ParentComponent } from './components/parent/parent.component';
import { ContentCardComponent } from './components/content-card/content-card.component';
import { AgGridTableExampleComponent } from './components/ag-grid-table-example/ag-grid-table-example.component';
import { TranslationDemoComponent } from './components/translation-demo/translation-demo.component';
import { CatalogDetailComponent } from './components/catalog-detail/catalog-detai.component';
//import { KoreAiComponent } from './kore-ai/kore-ai.component';

const routes: Routes = [{
  path: '',
  component: AppDemoContainerComponent,
  children: [
    { path: '', redirectTo: 'home-page', pathMatch: 'full' },
    { path: 'home-page', component: HomePageDemoComponent },
    { path: 'form-demo', component: FormDemoComponent },
    { path: 'child-comp', component: ChildComponent },
    { path: 'parent-comp', component: ParentComponent },
    { path: 'content-projection', component: ContentCardComponent },
    { path: 'ag-grid', component: AgGridTableExampleComponent },
    { path: 'translate', component: TranslationDemoComponent},
    //{ path: 'kore-ai', component: KoreAiComponent},
    { path: 'catalog-detail', component: CatalogDetailComponent }
  ]
}];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
})
export class AngularDemoRoutingModule { }
