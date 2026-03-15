import { describe, it, expect } from 'vitest';
import {
  routes,
  DashboardComponent,
  PortfolioComponent,
  StockListComponent,
  StockDetailComponent,
  NotFoundComponent,
} from './exercise';

describe('Exercise 1: Setup Routes', () => {
  describe('Route configuration', () => {
    it('should have routes defined', () => {
      expect(routes).toBeDefined();
      expect(Array.isArray(routes)).toBe(true);
      expect(routes.length).toBeGreaterThan(0);
    });

    it('should have redirect from empty path to dashboard', () => {
      const emptyRoute = routes.find((r) => r.path === '');
      expect(emptyRoute).toBeDefined();
      expect(emptyRoute?.redirectTo).toBe('/dashboard');
      expect(emptyRoute?.pathMatch).toBe('full');
    });

    it('should have dashboard route', () => {
      const dashboardRoute = routes.find((r) => r.path === 'dashboard');
      expect(dashboardRoute).toBeDefined();
      expect(dashboardRoute?.component).toBe(DashboardComponent);
    });

    it('should have portfolio route', () => {
      const portfolioRoute = routes.find((r) => r.path === 'portfolio');
      expect(portfolioRoute).toBeDefined();
      expect(portfolioRoute?.component).toBe(PortfolioComponent);
    });

    it('should have stocks list route', () => {
      const stocksRoute = routes.find((r) => r.path === 'stocks');
      expect(stocksRoute).toBeDefined();
      expect(stocksRoute?.component).toBe(StockListComponent);
    });

    it('should have stock detail route with :symbol parameter', () => {
      const detailRoute = routes.find((r) => r.path === 'stocks/:symbol');
      expect(detailRoute).toBeDefined();
      expect(detailRoute?.component).toBe(StockDetailComponent);
    });

    it('should have wildcard route for 404', () => {
      const wildcardRoute = routes.find((r) => r.path === '**');
      expect(wildcardRoute).toBeDefined();
      expect(wildcardRoute?.component).toBe(NotFoundComponent);
    });

    it('should have wildcard route as last route', () => {
      const lastRoute = routes[routes.length - 1];
      expect(lastRoute.path).toBe('**');
    });
  });

  describe('Route order', () => {
    it('should have specific routes before wildcard', () => {
      const wildcardIndex = routes.findIndex((r) => r.path === '**');
      const dashboardIndex = routes.findIndex((r) => r.path === 'dashboard');

      expect(dashboardIndex).toBeLessThan(wildcardIndex);
    });

    it('should have stocks/:symbol route (can be before or after stocks)', () => {
      const detailRoute = routes.find((r) => r.path === 'stocks/:symbol');
      expect(detailRoute).toBeDefined();
    });
  });
});
