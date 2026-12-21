import { TestBed } from '@angular/core/testing';

import { LayoutService } from './layout.service';

describe('LayoutService', () => {
  let service: LayoutService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LayoutService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('toggles only the mobile menu in overlay mode on a mobile viewport', () => {
    spyOn(service, 'isDesktop').and.returnValue(false);
    service.desktop.set(false);
    service.layoutConfig.update(config => ({ ...config, menuMode: 'overlay' }));

    service.onMenuToggle();
    expect(service.layoutState().staticMenuMobileActive).toBeTrue();
    expect(service.layoutState().overlayMenuActive).toBeFalse();

    service.onMenuToggle();
    expect(service.isMenuVisible()).toBeFalse();
    expect(service.isSidebarActive()).toBeFalse();
  });

  it('toggles overlay mode without changing the desktop static menu state', () => {
    spyOn(service, 'isDesktop').and.returnValue(true);
    service.desktop.set(true);
    service.layoutConfig.update(config => ({ ...config, menuMode: 'overlay' }));

    service.onMenuToggle();
    expect(service.isMenuVisible()).toBeTrue();
    expect(service.layoutState().staticMenuDesktopInactive).toBeFalse();
    service.closeMenu();
    expect(service.isMenuVisible()).toBeFalse();
  });
});
