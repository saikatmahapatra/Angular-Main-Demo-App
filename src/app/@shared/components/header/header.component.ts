import { Component, ChangeDetectionStrategy, ElementRef, HostListener, ViewChild, input } from '@angular/core';
import { LayoutService } from '@shared/services/layout.service';
import { MenuItem } from 'primeng/api';
import { MyAppConfig } from 'src/app/app.config';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class HeaderComponent {
  product = MyAppConfig.productName;
  items!: MenuItem[];
  showMenu = input<boolean>(true);
  notificationsOpen = false;
  notifications: string[] = [
    'Your leave request has been approved.',
    'Your timesheet is due this week.',
    'A new company update is available.',
    'A new holiday has been added to the calendar.',
    'Your profile information was updated.',
    'A project has been assigned to you.',
    'You have a new task to review.',
    'Your task deadline is approaching.',
    'Your leave balance has been updated.',
    'A team meeting has been scheduled.',
    'Your timesheet was approved.',
    'A new employee has joined your team.',
    'Your project status has been updated.',
    'A pending request needs your attention.',
    'Your weekly summary is available.'
  ];

  @ViewChild('notificationDropdown') private notificationDropdown!: ElementRef<HTMLElement>;
  @ViewChild('notificationButton') private notificationButton!: ElementRef<HTMLButtonElement>;
  @ViewChild('menuButton') private menuButton?: ElementRef<HTMLButtonElement>;

  constructor(public layoutService: LayoutService) {
  }

  focusMenuButton(): void {
    this.menuButton?.nativeElement.focus();
  }

  @HostListener('document:click', ['$event'])
  closeNotificationsOnOutsideClick(event: MouseEvent): void {
    if (this.notificationsOpen && event.target instanceof Node &&
        !this.notificationDropdown.nativeElement.contains(event.target)) {
      this.notificationsOpen = false;
    }
  }

  @HostListener('document:keydown.escape')
  closeNotificationsOnEscape(): void {
    if (this.notificationsOpen) {
      this.notificationsOpen = false;
      this.notificationButton.nativeElement.focus();
    }
  }

  // toggleDarkMode() {
  //   this.layoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
  // }
}
