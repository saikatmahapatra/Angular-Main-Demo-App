import {
  NgModule,
  CUSTOM_ELEMENTS_SCHEMA,
  inject,
  provideAppInitializer,
} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  HTTP_INTERCEPTORS,
  HttpClient,
  provideHttpClient,
  withInterceptorsFromDi,
  withXhr
} from '@angular/common/http';
import { AppComponent } from './app.component';
import { CoreModule } from './@core/core.module';
import { SharedModule } from './@shared/shared.module';
import { AppRoutingModule } from './app-routing.module';
import { AuthInterceptor } from './@core/interceptors/auth.interceptor';
import { ConfigService } from './@core/services/config.service';
import { ErrorPageNotFoundComponent } from './@components/error-page-not-found/error-page-not-found.component';
import { ErrorUnauthorizedComponent } from './@components/error-unauthorized/error-unauthorized.component';
import { ErrorPageComponent } from './@components/error-page/error-page.component';
import { FaqComponent } from './@components/faq/faq.component';
import { HttpLoaderFactory, initializeLanguage, TranslateLangModule } from './translate-language.module';
import { TranslateLoader, TranslateModule, TranslateService } from '@ngx-translate/core';
import { DEFAULT_LANGUAGE } from '@utils/const/common.constant';
import { providePrimeNG } from 'primeng/config';
import { MessageService } from 'primeng/api';
import MyPreset from './mypreset';
import { primeUiLicense } from './primeui-license.local';

export function init_app(configSvc: ConfigService) {
  return () => configSvc.initializeApp();
}

export function initializeApp(configService: ConfigService) {
  return async () => {
    await configService.initializeApp();
    // config.baseUrl = MyAppConfig.BASE_URL;
    // config.applicationGearId = CommonConfig.gearId;
    // await authService.initializePermissions();
    // userService.setUserPermissions(authService.permissions);
    // inactivityService.initialize();
  };
}
@NgModule({
  declarations: [
    AppComponent,
    ErrorPageNotFoundComponent,
    ErrorUnauthorizedComponent,
    ErrorPageComponent,
    FaqComponent,
  ],
  exports: [
    ErrorPageComponent,
    ErrorPageNotFoundComponent,
    ErrorUnauthorizedComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    CoreModule,
    SharedModule,
    TranslateLangModule,
    TranslateModule.forRoot({
      defaultLanguage: DEFAULT_LANGUAGE,
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    // Routing modules must be at the last and AppRouting Module must be the last one.
    AppRoutingModule,
  ],
  providers: [
    provideAppInitializer(() => {
      const initializerFn = initializeApp(inject(ConfigService));
      return initializerFn();
    }),
    provideAppInitializer(() => initializeLanguage(inject(TranslateService))),
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    provideHttpClient(withXhr(), withInterceptorsFromDi()),
    providePrimeNG({
      theme: { preset: MyPreset, options: { darkModeSelector: '.app-dark' } },
      license: primeUiLicense
    }),
    MessageService
  ],
})
export class AppModule { }
