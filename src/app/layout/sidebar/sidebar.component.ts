import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, NgClass, NgFor} from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, NgClass, NgFor],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  constructor(private router: Router) {}

  mainTabs = [
    { label: 'Home', path: '/dashboard', icon: 'home' },
    { label: 'Employees', path: '/employees', icon: 'persons' },
    { label: 'Settings', path: '/settings', icon: 'settings' },
  ];

  reportTab = { label: 'Reports', path: '/reports', icon: 'report' };

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  isActive(path: string): boolean {
    return this.router.url === path;
  }
}
