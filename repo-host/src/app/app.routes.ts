import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  //   { path: '', redirectTo: 'analytics', pathMatch: 'full' },

  // Load MFE1 Dashboard
  {
    path: 'dashboard',
    loadComponent: () => loadRemoteModule('repo-mfe1', './Dashboard').then((m) => m.Dashboard),
  },

  // Load MFE2 Analytics
  {
    path: 'analytics',
    loadComponent: () => loadRemoteModule('repo-mfe2', './Analytics').then((m) => m.Analytics),
  },

  // Load MFE3 Settings
  {
    path: 'profile',
    loadComponent: () => loadRemoteModule('repo-mfe3', './Profile').then((m) => m.Profile),
  },
];
