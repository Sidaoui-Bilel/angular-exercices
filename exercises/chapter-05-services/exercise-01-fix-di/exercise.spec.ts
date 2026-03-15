import { describe, it, expect, beforeEach } from 'vitest';
import { StockDashboardComponent, StockDataService } from './exercise';
import { TestBed, ComponentFixture } from '@angular/core/testing';

describe('Exercise 1: Fix DI Bug', () => {
  let component: StockDashboardComponent;
  let fixture: ComponentFixture<StockDashboardComponent>;
  let service: StockDataService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockDashboardComponent],
      providers: [StockDataService],
    }).compileComponents();

    service = TestBed.inject(StockDataService);
    fixture = TestBed.createComponent(StockDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('StockDataService', () => {
    it('should be injectable', () => {
      expect(service).toBeDefined();
    });

    it('should return all stocks', () => {
      const stocks = service.getAllStocks();
      expect(stocks.length).toBe(3);
    });

    it('should find stock by symbol', () => {
      const apple = service.getStockBySymbol('AAPL');
      expect(apple).toBeDefined();
      expect(apple?.name).toBe('Apple Inc.');
    });
  });

  describe('StockDashboardComponent', () => {
    it('should create', () => {
      expect(component).toBeDefined();
    });

    it('should have stocks array', () => {
      expect(component.stocks).toBeDefined();
      expect(Array.isArray(component.stocks)).toBe(true);
    });

    it('should display all stocks', () => {
      const element = fixture.nativeElement;
      expect(element.textContent).toContain('AAPL');
      expect(element.textContent).toContain('MSFT');
      expect(element.textContent).toContain('JPM');
    });

    it('should display stock names', () => {
      const element = fixture.nativeElement;
      expect(element.textContent).toContain('Apple Inc.');
      expect(element.textContent).toContain('Microsoft');
    });

    it('should display stock prices', () => {
      const element = fixture.nativeElement;
      expect(element.textContent).toContain('178.52');
      expect(element.textContent).toContain('378.91');
    });
  });
});
