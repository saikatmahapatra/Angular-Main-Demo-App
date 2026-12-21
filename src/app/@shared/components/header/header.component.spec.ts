import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LayoutService } from '@shared/services/layout.service';

import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HeaderComponent ],
      providers: [{ provide: LayoutService, useValue: { isMenuVisible: () => true } }],
      schemas: [NO_ERRORS_SCHEMA]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('toggles notifications and closes them on an outside click', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('[aria-label="Notifications"]');

    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(fixture.nativeElement.querySelector('#header-notifications')).toBeNull();

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(fixture.nativeElement.querySelectorAll('#header-notifications li').length).toBe(component.notifications.length);

    document.body.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(fixture.nativeElement.querySelector('#header-notifications')).toBeNull();
  });

  it('renders notification messages from the component array', () => {
    component.notifications = ['First update', 'Second update'];
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('[aria-label="Notifications"]');
    button.click();
    fixture.detectChanges();

    const messages: NodeListOf<HTMLLIElement> = fixture.nativeElement.querySelectorAll('#header-notifications li');
    expect(Array.from(messages, message => message.textContent?.trim())).toEqual(component.notifications);
  });

  it('closes notifications on Escape and returns focus to the bell', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('[aria-label="Notifications"]');
    button.click();
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);
  });

  it('toggles the profile menu and closes it on outside interaction', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button[aria-label="Profile"]');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    button.click();
    fixture.detectChanges();

    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(fixture.nativeElement.querySelectorAll('#header-profile a').length).toBe(3);
    document.body.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('closes the profile menu on Escape and returns focus to its button', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button[aria-label="Profile"]');
    button.click();
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);
  });

  it('keeps the profile and notification menus mutually exclusive', () => {
    const profile: HTMLButtonElement = fixture.nativeElement.querySelector('button[aria-label="Profile"]');
    const notifications: HTMLButtonElement = fixture.nativeElement.querySelector('button[aria-label="Notifications"]');
    notifications.click();
    fixture.detectChanges();
    profile.click();
    fixture.detectChanges();
    expect(component.notificationsOpen).toBeFalse();
    expect(component.profileOpen).toBeTrue();

    notifications.click();
    fixture.detectChanges();
    expect(component.notificationsOpen).toBeTrue();
    expect(component.profileOpen).toBeFalse();
  });

  it('closes the profile menu when an option is selected', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button[aria-label="Profile"]');
    button.click();
    fixture.detectChanges();
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('#header-profile a');
    link.click();
    fixture.detectChanges();
    expect(component.profileOpen).toBeFalse();
  });
});
