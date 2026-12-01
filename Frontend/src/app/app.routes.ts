
import { Routes } from '@angular/router';

import { MainLayout } from './layout/main-layout/main-layout';
import { Dashboard } from './features/dashboard/dashboard';
import { Employees } from './features/employees/employees';
import { Skills } from './features/skills/skills';
import { Projects } from './features/projects/projects';
import { ProjectSkills } from './features/project-skills/project-skills';
import { ResourcePool } from './features/resource-pool/resource-pool';
import { ProjectCandidates } from './features/project-candidates/project-candidates';
import { Allocations } from './features/allocations/allocations';

import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login')
        .then(m => m.Login)
  },
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard, roleGuard],
    // Re-checks the session and role on every navigation between child pages.
    canActivateChild: [authGuard, roleGuard],
    children: [
      {
        path: 'dashboard',
        component: Dashboard
      },
      {
        path: 'employees',
        component: Employees
      },
      {
        path: 'skills',
        component: Skills
      },
      {
        path: 'projects',
        component: Projects
      },
      {
        path: 'project-skills',
        component: ProjectSkills
      },
      {
        path: 'resource-pool',
        component: ResourcePool
      },
      {
        path: 'project-candidates',
        component: ProjectCandidates
      },
      {
        path: 'allocations',
        component: Allocations
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
