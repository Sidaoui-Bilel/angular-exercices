import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: '/welcome' },
  {
    path: 'welcome',
    loadChildren: () => import('./pages/welcome/welcome.routes').then((m) => m.WELCOME_ROUTES),
  },
  {
    path: 'tutorials',
    loadChildren: () =>
      import('./pages/tutorials/tutorials.routes').then((m) => m.TUTORIALS_ROUTES),
  },
];
