import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, Pipe, PipeTransform } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { LANGUAGE_LIST } from '@utils/const/common.constant';
import { initializeLanguage } from '../../../translate-language.module';
import { LanguageSwitchComponent } from './language-switch.component';

@Pipe({ name: 'translate', standalone: false })
class TestTranslatePipe implements PipeTransform {
  transform(key: string): string {
    return key === 'language.change' ? 'Change language' : key;
  }
}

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

      initializeLanguage(translate);

      expect(localStorage.getItem('appLang')).toBe(canonical);
      expect(translate.use).toHaveBeenCalledWith(canonical);
    });
  }

  it('initializes English when no language was saved', () => {
    initializeLanguage(translate);

    expect(translate.addLangs).toHaveBeenCalledWith(LANGUAGE_LIST.map(language => language.code));
    expect(translate.use).toHaveBeenCalledWith('en-US');
    expect(localStorage.getItem('appLang')).toBeNull();
  });

  it('loads a saved BCP 47 locale unchanged', () => {
    localStorage.setItem('appLang', 'zh-Hant');

    initializeLanguage(translate);

    expect(translate.use).toHaveBeenCalledWith('zh-Hant');
  });

  it('falls back to English for an unsupported saved locale', () => {
    localStorage.setItem('appLang', 'unknown');

    initializeLanguage(translate);

    expect(localStorage.getItem('appLang')).toBe('en-US');
    expect(translate.use).toHaveBeenCalledWith('en-US');
  });

  describe('header markup', () => {
    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [CommonModule],
        declarations: [LanguageSwitchComponent, TestTranslatePipe],
        providers: [{ provide: TranslateService, useValue: translate }],
        schemas: [CUSTOM_ELEMENTS_SCHEMA]
      }).compileComponents();
    });

    it('labels the icon button and identifies the selected locale', () => {
      const fixture = TestBed.createComponent(LanguageSwitchComponent);
      fixture.detectChanges();

      const trigger: HTMLButtonElement = fixture.nativeElement.querySelector('.dropdown > button');
      const selected: HTMLButtonElement = fixture.nativeElement.querySelector('.dropdown-item[aria-current="true"]');
      expect(trigger.getAttribute('aria-label')).toBe('Change language: EN-US');
      expect(trigger.title).toBe('Change language: EN-US');
      expect(trigger.querySelector('app-icon')).not.toBeNull();
      expect(selected.textContent).toContain('en-US');
      expect(selected.classList.contains('active')).toBeTrue();
      expect(fixture.nativeElement.querySelector('.dropdown-menu-end')).not.toBeNull();
      expect(trigger.id).toBe('');
    });

    it('shows the language selected during app initialization', () => {
      translate.currentLang = 'bn-IN';
      const fixture = TestBed.createComponent(LanguageSwitchComponent);
      fixture.detectChanges();

      const selected: HTMLButtonElement = fixture.nativeElement.querySelector('.dropdown-item[aria-current="true"]');
      expect(selected.textContent).toContain('bn-IN');
    });

    it('supports header classes and remains visible when the icon is disabled', () => {
      const fixture = TestBed.createComponent(LanguageSwitchComponent);
      fixture.componentInstance.showBtnIcon = false;
      fixture.componentInstance.showTooltip = false;
      fixture.componentInstance.buttonText = 'Languages';
      fixture.componentInstance.buttonClass = 'btn-header-action';
      fixture.detectChanges();

      const trigger: HTMLButtonElement = fixture.nativeElement.querySelector('.dropdown > button');
      expect(trigger.querySelector('app-icon')).toBeNull();
      expect(trigger.textContent).toContain('Languages');
      expect(trigger.classList.contains('btn-header-action')).toBeTrue();
      expect(trigger.hasAttribute('title')).toBeFalse();
      expect(trigger.getAttribute('aria-label')).toBe('Change language: EN-US');
    });
  });
});
