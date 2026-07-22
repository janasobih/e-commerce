import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { env } from '../../../env/env';
import { ICategory, ICategoryRes } from '../model/category.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  constructor(private http: HttpClient) {}

  private apiUrl = env.apiUrl + 'category';

  getCategory() {
    return this.http.get<ICategoryRes>(this.apiUrl);
  }

  getDeletedCategory() {
    return this.http.get<ICategoryRes>(this.apiUrl + '/deletedCategory');
  }

  postCategory(data: FormData) {
    return this.http.post<ICategoryRes>(this.apiUrl, data);
  }

  updateCategory(slug: string, data: FormData) {
    return this.http.patch<ICategory>(`${this.apiUrl}/${slug}`, data);
  }
}
