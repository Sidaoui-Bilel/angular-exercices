import { Routes } from '@angular/router';
import { canActivate } from './pages/tutorials/guards/route.guard';
import { Welcome } from './pages/welcome/container/welcome';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: '/welcome' },

  {
    path: 'welcome',
    component: Welcome,
    canActivate: [canActivate],
  },
  {
    path: 'tutorials',
    loadChildren: () =>
      import('./pages/tutorials/tutorials.routes').then((m) => m.TUTORIALS_ROUTES),
  },
];
