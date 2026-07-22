import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { env } from '../../../env/env';
import { ISubCategoryRes } from '../model/subCatecory.model';

@Injectable({
  providedIn: 'root',
})
export class SubCategoryService {
  constructor(private http: HttpClient) {}

  private apiUrl = env.apiUrl + 'subCategory';

  getSubCategory() {
    return this.http.get<ISubCategoryRes>(this.apiUrl);
  }

  getDeletedSubCategory() {
    return this.http.get<ISubCategoryRes>(this.apiUrl + '/deletesubcategory');
  }

  postSubCategory(data: FormData) {
    return this.http.post<ISubCategoryRes>(this.apiUrl, data);
  }

  updateSubCategory(slug: string, data: FormData) {
    return this.http.patch<ISubCategoryRes>(`${this.apiUrl}/${slug}`, data);
  }
}
