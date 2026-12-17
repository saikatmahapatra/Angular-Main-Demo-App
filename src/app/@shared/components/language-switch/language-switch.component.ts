import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DEFAULT_LANGUAGE, LANGUAGE_LIST } from '@utils/const/common.constant';
@Component({
    selector: 'app-language-switch',
    templateUrl: './language-switch.component.html',
    styleUrl: './language-switch.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class LanguageSwitchComponent implements OnInit {
  @Input() showBtnIcon = true;
  @Input() showBtnText = false;
  @Input() showTooltip = true;
  @Input() buttonClass = '';
  @Input() iconClass = '';
  @Input() textClass = '';
  @Input() buttonText = '';
  selectedLang: string = DEFAULT_LANGUAGE;
  selectedLangLabel: string = '';
  languageListDropdown = LANGUAGE_LIST;
  allowedLanguageList: Array<string> = [];

  constructor(private tranlateSvc: TranslateService) {
    const list: Array<string> = [];
    LANGUAGE_LIST.forEach((lang) => {
      list.push(lang.code);
    });
    this.tranlateSvc.addLangs(list);
    this.allowedLanguageList = this.tranlateSvc.getLangs();
    const savedLang = localStorage.getItem('appLang');
    const normalizedLang = savedLang?.replace(/_/g, '-');
    if (normalizedLang && this.allowedLanguageList.includes(normalizedLang)) {
      this.selectedLang = normalizedLang;
    }
    if (savedLang && savedLang !== this.selectedLang) {
      localStorage.setItem('appLang', this.selectedLang);
    }
    this.tranlateSvc.use(this.selectedLang);
  }

  ngOnInit() {
    this.getSelectedLangLabel();
  }

  changeLanguage(langCode: string) {
    if (langCode && this.allowedLanguageList.includes(langCode)) {
      localStorage.setItem('appLang', langCode);
      this.selectedLang = langCode;
      window.location.reload();
      this.getSelectedLangLabel();
    }
  }

  getSelectedLangLabel() {
    const lang = LANGUAGE_LIST.find((lang) => lang.code === this.selectedLang);
    this.selectedLangLabel = lang ? lang.label : 'EN-US';
  }
}
