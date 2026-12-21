import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HighlightDirective } from './directives/highlight.directive';
import { CheckCapsLockDirective } from './directives/check-caps-lock.directive';
import { ExponentialStrengthPipe } from './pipes/exponential-strength.pipe';
import { MaskPipe } from './pipes/mask.pipe';
import { OrderByPipe } from './pipes/order-by.pipe';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { AuthLayoutComponent } from './components/layouts/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './components/layouts/main-layout/main-layout.component';
import { ValidationErrorComponent } from './components/validation-error/validation-error.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { LoaderComponent } from './components/loader/loader.component';
import { StatusIndicatorDirective } from './directives/status-indicator.directive';
import { ThemeSwitchComponent } from './components/theme-switch/theme-switch.component';
//import { CookieConsentComponent } from './components/cookie-consent/cookie-consent.component';
import { ScrollToTopComponent } from './components/scroll-to-top/scroll-to-top.component';
import { BreadcrumbComponent } from './components/breadcrumb/breadcrumb.component';
import { LanguageSwitchComponent } from './components/language-switch/language-switch.component';
import { TranslateLangModule } from '../translate-language.module';
import { AppMenuitemComponent } from './components/sidebar/menuitem.component';
import { ThemeConfigComponent } from './components/theme-config/theme-config.component';
import { LogoComponent } from './components/logo/logo.component';
import { UiKitModule } from '../@ui-kit/ui-kit.module';
import { DefaultLayoutComponent } from './components/layouts/default-layout/default-layout.component';
import { A11yModule } from '@angular/cdk/a11y';


const data = [
  HighlightDirective,
  ExponentialStrengthPipe,
  MaskPipe,
  OrderByPipe,
  CheckCapsLockDirective,
  HeaderComponent,
  FooterComponent,
  ValidationErrorComponent,
  AuthLayoutComponent,
  MainLayoutComponent,
  DefaultLayoutComponent,
  SidebarComponent,
  AppMenuitemComponent,
  LoaderComponent,
  StatusIndicatorDirective,
  ThemeSwitchComponent,
  ScrollToTopComponent,
  BreadcrumbComponent,
  LanguageSwitchComponent,
  ThemeConfigComponent,
  LogoComponent
];

@NgModule({
  imports: [
    RouterModule,
    TranslateLangModule,
    CommonModule,
    A11yModule,
    FormsModule,
    ReactiveFormsModule,
    UiKitModule
  ],
  declarations: [
    ...data   
  ],
  providers: [],
  exports: [
    ...data
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SharedModule {
}
