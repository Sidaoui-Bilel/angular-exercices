import { describe, it, expect, beforeEach } from 'vitest';
import { WatchlistService, AddResponse, DeleteResponse, UpdateResponse } from './exercise';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

describe('Exercise 2: POST Request - WatchlistService', () => {
  let service: WatchlistService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [WatchlistService, provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(WatchlistService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  describe('Injectable', () => {
    it('should be injectable', () => {
      expect(service).toBeDefined();
    });
  });

  describe('addToWatchlist', () => {
    it('should POST to /api/watchlist', () => {
      const mockResponse: AddResponse = {
        success: true,
        item: { symbol: 'AAPL', addedAt: '2024-01-01' },
      };

      service.addToWatchlist('AAPL').subscribe((response) => {
        expect(response.success).toBe(true);
        expect(response.item.symbol).toBe('AAPL');
      });

      const req = httpMock.expectOne('/api/watchlist');
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ symbol: 'AAPL' });
      req.flush(mockResponse);
    });

    it('should send symbol in request body', () => {
      service.addToWatchlist('MSFT').subscribe();

      const req = httpMock.expectOne('/api/watchlist');
      expect(req.request.body.symbol).toBe('MSFT');
      req.flush({ success: true, item: { symbol: 'MSFT', addedAt: '' } });
    });
  });

  describe('removeFromWatchlist', () => {
    it('should DELETE to /api/watchlist/:symbol', () => {
      const mockResponse: DeleteResponse = {
        success: true,
        symbol: 'AAPL',
      };

      service.removeFromWatchlist('AAPL').subscribe((response) => {
        expect(response.success).toBe(true);
        expect(response.symbol).toBe('AAPL');
      });

      const req = httpMock.expectOne('/api/watchlist/AAPL');
      expect(req.request.method).toBe('DELETE');
      req.flush(mockResponse);
    });

    it('should include symbol in URL', () => {
      service.removeFromWatchlist('GOOGL').subscribe();

      const req = httpMock.expectOne('/api/watchlist/GOOGL');
      expect(req.request.url).toContain('GOOGL');
      req.flush({ success: true, symbol: 'GOOGL' });
    });
  });

  describe('updateNotes', () => {
    it('should PUT to /api/watchlist/:symbol', () => {
      const mockResponse: UpdateResponse = {
        success: true,
        item: { symbol: 'AAPL', addedAt: '2024-01-01', notes: 'Buy more' },
      };

      service.updateNotes('AAPL', 'Buy more').subscribe((response) => {
        expect(response.success).toBe(true);
        expect(response.item.notes).toBe('Buy more');
      });

      const req = httpMock.expectOne('/api/watchlist/AAPL');
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual({ notes: 'Buy more' });
      req.flush(mockResponse);
    });

    it('should send notes in request body', () => {
      service.updateNotes('JPM', 'Strong financials').subscribe();

      const req = httpMock.expectOne('/api/watchlist/JPM');
      expect(req.request.body.notes).toBe('Strong financials');
      req.flush({ success: true, item: { symbol: 'JPM', addedAt: '', notes: '' } });
    });
  });
});
