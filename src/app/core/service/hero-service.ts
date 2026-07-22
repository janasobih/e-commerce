import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IHero, IHeroRes } from '../model/hero.model';
import { env } from '../../../env/env';

@Injectable({
  providedIn: 'root',
})
export class HeroService {
  constructor(private http: HttpClient) {}

  private apiUrl = env.apiUrl + 'hero';

  getHero() {
    return this.http.get<IHeroRes>(this.apiUrl);
  }

  postHero(data: FormData) {
    return this.http.post<IHeroRes>(this.apiUrl, data);
  }

  updateHero(id: string, data: FormData) {
    return this.http.patch<IHeroRes>(`${this.apiUrl}/${id}`, data);
  }
}
