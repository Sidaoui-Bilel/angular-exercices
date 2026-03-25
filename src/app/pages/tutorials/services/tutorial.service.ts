import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { of } from 'rxjs';

export interface Tutorial {
  id: number;
  title: string;
  description: string;
  published: boolean;
}

@Injectable()
export class TutorialService {
  name = 'tutorial';

  private readonly httpClient = inject(HttpClient);

  getTutorials() {
    return of<Tutorial[]>([
      { id: 1, title: 'Tutorial 1', description: 'Description 1', published: true },
      { id: 2, title: 'Tutorial 2', description: 'Description 2', published: false },
    ]);
    return this.httpClient.get<Tutorial[]>('/api/tutorials');
  }

  gettest() {
    return httpResource(() => ({ url: '/api/test', method: 'GET' }));
  }
}
