
import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import {
  LucideHouse,
  LucideUsers,
  LucideGraduationCap,
  LucideBriefcaseBusiness,
  LucideUserRoundSearch,
  LucideClipboardList,
  LucideCalendarCheck,
  LucidePanelLeftClose,
  LucidePanelLeftOpen,
  LucideLogOut
} from '@lucide/angular';

import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    LucideHouse,
    LucideUsers,
    LucideGraduationCap,
    LucideBriefcaseBusiness,
    LucideUserRoundSearch,
    LucideClipboardList,
    LucideCalendarCheck,
    LucidePanelLeftClose,
    LucidePanelLeftOpen,
    LucideLogOut
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  isCollapsed = false;

  readonly userEmail = this.authService.getUserEmail() ?? 'User';
  readonly userRole = this.authService.getUserRoles().join(', ') || 'User';
  readonly userInitial = this.userEmail.charAt(0).toUpperCase() || 'U';

  readonly navigationItems = [
    { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
    { label: 'Employees', route: '/employees', icon: 'employees' },
    { label: 'Skills', route: '/skills', icon: 'skills' },
    { label: 'Projects', route: '/projects', icon: 'projects' },
    { label: 'Resource Pool', route: '/resource-pool', icon: 'resource-pool' },
    { label: 'Project Candidates', route: '/project-candidates', icon: 'candidates' },
    { label: 'Allocations', route: '/allocations', icon: 'allocations' },
    { label: 'Project Skills', route: '/project-skills', icon: 'project-skills' }
  ];

  toggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
