import { NgModule } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { DEFAULT_LANGUAGE, LANGUAGE_LIST } from '@utils/const/common.constant';

// AoT requires an exported function for factories
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

export function initializeLanguage(translate: TranslateService) {
  const languages = LANGUAGE_LIST.map(language => language.code);
  translate.addLangs(languages);
  const savedLang = localStorage.getItem('appLang');
  const normalizedLang = savedLang?.replace(/_/g, '-');
  const selectedLang = normalizedLang && languages.includes(normalizedLang) ? normalizedLang : DEFAULT_LANGUAGE;
  if (savedLang && savedLang !== selectedLang) {
    localStorage.setItem('appLang', selectedLang);
  }
  return translate.use(selectedLang);
}

@NgModule({
  imports: [TranslateModule],
  exports: [TranslateModule]
})
export class TranslateLangModule { }
