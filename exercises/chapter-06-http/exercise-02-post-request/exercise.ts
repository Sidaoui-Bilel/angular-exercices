/**
 * Exercise 2: POST Request
 *
 * Create a service with HTTP mutation methods.
 */

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface WatchlistItem {
  symbol: string;
  addedAt: string;
  notes?: string;
}

export interface AddResponse {
  success: boolean;
  item: WatchlistItem;
}

export interface DeleteResponse {
  success: boolean;
  symbol: string;
}

export interface UpdateResponse {
  success: boolean;
  item: WatchlistItem;
}

// TODO: Add @Injectable decorator
@Injectable({
  providedIn: 'root',
})
export class WatchlistService {
  // TODO: Inject HttpClient
  // private http = inject(HttpClient);
  private http = inject(HttpClient);

  private readonly API_URL = '/api/watchlist';

  // TODO: Implement addToWatchlist
  // POST to /api/watchlist with body { symbol }
  // Returns Observable<AddResponse>
  addToWatchlist(symbol: string): Observable<AddResponse> {
    // Your code here
    // return this.http.post<AddResponse>(this.API_URL, { symbol });
    return this.http.post<AddResponse>(this.API_URL, { symbol });
  }

  // TODO: Implement removeFromWatchlist
  // DELETE to /api/watchlist/:symbol
  // Returns Observable<DeleteResponse>
  removeFromWatchlist(symbol: string): Observable<DeleteResponse> {
    // Your code here
    // Hint: use template literal for URL with symbol
    // return this.http.delete<DeleteResponse>(`${this.API_URL}/${symbol}`);
    return this.http.delete<DeleteResponse>(`${this.API_URL}/${symbol}`);
  }

  // TODO: Implement updateNotes
  // PUT to /api/watchlist/:symbol with body { notes }
  // Returns Observable<UpdateResponse>
  updateNotes(symbol: string, notes: string): Observable<UpdateResponse> {
    // Your code here
    return this.http.put<UpdateResponse>(`${this.API_URL}/${symbol}`, { notes });
  }
}
