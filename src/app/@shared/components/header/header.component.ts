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
  profileOpen = false;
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
  @ViewChild('profileDropdown') private profileDropdown!: ElementRef<HTMLElement>;
  @ViewChild('profileButton') private profileButton!: ElementRef<HTMLButtonElement>;

  constructor(public layoutService: LayoutService) {
  }

  focusMenuButton(): void {
    this.menuButton?.nativeElement.focus();
  }

  toggleNotifications(): void {
    this.notificationsOpen = !this.notificationsOpen;
    this.profileOpen = false;
  }

  toggleProfile(): void {
    this.profileOpen = !this.profileOpen;
    this.notificationsOpen = false;
  }

  @HostListener('document:click', ['$event'])
  @HostListener('document:focusin', ['$event'])
  closeMenusOnOutsideInteraction(event: Event): void {
    if (!(event.target instanceof Node)) return;
    if (this.notificationsOpen && !this.notificationDropdown.nativeElement.contains(event.target)) {
      this.notificationsOpen = false;
    }
    if (this.profileOpen && !this.profileDropdown.nativeElement.contains(event.target)) {
      this.profileOpen = false;
    }
  }

  @HostListener('document:keydown.escape')
  closeMenusOnEscape(): void {
    if (this.profileOpen) {
      this.profileOpen = false;
      this.profileButton.nativeElement.focus();
    } else if (this.notificationsOpen) {
      this.notificationsOpen = false;
      this.notificationButton.nativeElement.focus();
    }
  }
}
