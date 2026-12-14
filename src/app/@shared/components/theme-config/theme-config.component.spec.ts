import { CommonModule } from '@angular/common';
import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LayoutService } from '@shared/services/layout.service';
import { SelectButtonModule } from 'primeng/selectbutton';

import { ThemeConfigComponent } from './theme-config.component';

describe('ThemeConfigComponent', () => {
  let component: ThemeConfigComponent;
  let fixture: ComponentFixture<ThemeConfigComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ThemeConfigComponent],
      imports: [CommonModule, FormsModule, SelectButtonModule],
      providers: [
        { provide: Router, useValue: { url: '/uikit' } },
        {
          provide: LayoutService,
          useValue: { layoutConfig: signal({ preset: 'Aura', primary: 'emerald', surface: null, darkTheme: false, menuMode: 'static' }) }
        }
      ]
    });
    fixture = TestBed.createComponent(ThemeConfigComponent);
    component = fixture.componentInstance;
    spyOn(component, 'onPresetChange');
    spyOn(component, 'applyTheme');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates the visible and accessible selected color', () => {
    const previous: HTMLButtonElement = fixture.nativeElement.querySelector('[aria-label="Primary color: emerald"]');
    const selected: HTMLButtonElement = fixture.nativeElement.querySelector('[aria-label="Primary color: blue"]');

    expect(previous.getAttribute('aria-pressed')).toBe('true');
    selected.click();
    fixture.detectChanges();

    expect(previous.getAttribute('aria-pressed')).toBe('false');
    expect(selected.getAttribute('aria-pressed')).toBe('true');
    expect(selected.classList.contains('is-selected')).toBeTrue();
  });
});
