import { Component, OnDestroy, ChangeDetectionStrategy, HostListener, ViewChild, effect } from '@angular/core';
import { LayoutService } from '@shared/services/layout.service';
import { AuthService } from '@core/services/auth.service';
import { HeaderComponent } from '../../header/header.component';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class MainLayoutComponent implements OnDestroy {
  @ViewChild(HeaderComponent) private header?: HeaderComponent;

  constructor(public layoutService: LayoutService, public authService: AuthService) {
    effect(() => {
      document.body.classList.toggle('blocked-scroll', this.layoutService.isMobileMenuOpen());
    });
  }

  closeMenu(): void {
    if (!this.layoutService.isSidebarActive()) return;
    this.layoutService.closeMenu();
    requestAnimationFrame(() => this.header?.focusMenuButton());
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

  @HostListener('window:resize')
  onResize(): void {
    const desktop = this.layoutService.isDesktop();
    if (desktop !== this.layoutService.desktop()) {
      const wasOpen = this.layoutService.isSidebarActive();
      this.layoutService.desktop.set(desktop);
      this.layoutService.closeMenu();
      if (wasOpen) requestAnimationFrame(() => this.header?.focusMenuButton());
    }
  }

  ngOnDestroy(): void {
    this.layoutService.closeMenu();
    document.body.classList.remove('blocked-scroll');
  }

  get containerClass() {
    return {
      'layout-overlay': this.layoutService.layoutConfig().menuMode === 'overlay',
      'layout-static': this.layoutService.layoutConfig().menuMode === 'static',
      'layout-static-inactive': this.layoutService.layoutState().staticMenuDesktopInactive && this.layoutService.layoutConfig().menuMode === 'static',
      'layout-overlay-active': this.layoutService.layoutState().overlayMenuActive,
      'layout-mobile-active': this.layoutService.layoutState().staticMenuMobileActive
    };
  }
}
