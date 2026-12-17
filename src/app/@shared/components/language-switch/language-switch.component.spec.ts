import { TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { LANGUAGE_LIST } from '@utils/const/common.constant';
import { LanguageSwitchComponent } from './language-switch.component';

describe('LanguageSwitchComponent', () => {
  let translate: jasmine.SpyObj<TranslateService>;
  let previousLanguage: string | null;

  beforeEach(() => {
    previousLanguage = localStorage.getItem('appLang');
    localStorage.removeItem('appLang');
    translate = jasmine.createSpyObj<TranslateService>('TranslateService', ['addLangs', 'getLangs', 'use']);
    translate.getLangs.and.returnValue(LANGUAGE_LIST.map(language => language.code));
    translate.use.and.returnValue(of({}));
  });

  afterEach(() => {
    if (previousLanguage === null) {
      localStorage.removeItem('appLang');
    } else {
      localStorage.setItem('appLang', previousLanguage);
    }
  });

  for (const [legacy, canonical] of [['en_US', 'en-US'], ['es_US', 'es-US'], ['bn_IN', 'bn-IN']]) {
    it(`migrates saved ${legacy} to ${canonical}`, () => {
      localStorage.setItem('appLang', legacy);

      const component = new LanguageSwitchComponent(translate);
      component.ngOnInit();

      expect(component.selectedLang).toBe(canonical);
      expect(localStorage.getItem('appLang')).toBe(canonical);
      expect(translate.use).toHaveBeenCalledWith(canonical);
    });
  }

  it('loads a saved BCP 47 locale unchanged', () => {
    localStorage.setItem('appLang', 'zh-Hant');

    const component = new LanguageSwitchComponent(translate);

    expect(component.selectedLang).toBe('zh-Hant');
    expect(translate.use).toHaveBeenCalledWith('zh-Hant');
  });

  it('falls back to English for an unsupported saved locale', () => {
    localStorage.setItem('appLang', 'unknown');

    const component = new LanguageSwitchComponent(translate);

    expect(component.selectedLang).toBe('en-US');
    expect(localStorage.getItem('appLang')).toBe('en-US');
    expect(translate.use).toHaveBeenCalledWith('en-US');
  });
});
