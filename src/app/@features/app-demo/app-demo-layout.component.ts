import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonService } from '@core/services/common.service';

@Component({
  selector: 'app-app-demo-layout',
  standalone: false,
  template: `
    <h1>{{ title }}</h1>
    <h5>{{ subtitle }}</h5>
    <div class="mb-4">
      @for (menu of menuLinks; track menu) {
        <a [routerLink]="[menu.link]" class="text-primary-600 hover:underline dark:text-primary-500 me-4">{{ menu.text }}</a>
      }
    </div>
    <router-outlet></router-outlet>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: ``,
})
export class AppDemoLayoutComponent {
  title = 'Angular Concepts';
  subtitle = 'Fundamentals of Angular and self learning';

  menuLinks = [
    { link: '/demo/test', text: 'Test Component' },
    { link: '/demo/template-basic', text: 'Template Basic (Data, Event Binding etc)' },
    { link: '/demo/types-of-angular-directive', text: 'Directive' },
    { link: '/demo/pipes', text: 'Pipes' },
    { link: '/demo/user-input-binding', text: 'Data Binding' },
    { link: '/demo/template-driven-form', text: 'Template Driven Form' },
    { link: '/demo/reactive-form', text: 'Reactive Form' },
    { link: '/demo/angular-services', text: 'Use of Service' },
    { link: '/demo/parent-comp', text: 'Parent-Child Component' },
    { link: '/demo/employee', text: 'Observable (RxJS Operators)' },
    { link: '/demo/tranfer-fund', text: 'Routing Basic' },
    { link: '/demo/content-projection', text: 'Content Projection' },
    { link: '/demo/ag-grid', text: 'AG Grid Demo' },
    { link: '/demo/translate', text: 'NGX-Translation (i18n)' },
    { link: '/demo/kore-ai', text: 'Kore.ai poc' },
    { link: '/uikit', text: 'Reusable Standalone UI Components (Design System)' },
    { link: '/demo/catalog-detail', text: 'Catalog Detail (Signal-based Store)' },
    { link: '/demo/shopping-cart', text: 'E-Commerce Shopping Cart' }
  ];

  constructor(private commonSvc: CommonService) {
    this.commonSvc.setTitle('Angular Concepts Example');
  }
}
