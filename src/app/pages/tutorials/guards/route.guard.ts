import { CanActivateFn } from '@angular/router';

export const canActivate: CanActivateFn = () => {
  const isAuthenticated = true; // Replace with actual authentication check
  return isAuthenticated;
};
