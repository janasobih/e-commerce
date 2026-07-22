import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IProductListRes, IProductRes } from '../model/product.model';
import { env } from '../../../env/env';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}

  private apiUrl = env.apiUrl + 'product';

  getAllProduct() {
    return this.http.get<IProductListRes>(this.apiUrl);
  }

  getProductBySlug(slug: string) {
    return this.http.get<IProductRes>(this.apiUrl + '/' + slug);
  }

  getRelatedProduct(slug: string) {
    return this.http.get<IProductListRes>(this.apiUrl + '/related/' + slug);
  }

  getBestSelarProduct() {
    return this.http.get<IProductListRes>(this.apiUrl + '/bestseler');
  }

  getNewArrivalProduct() {
    return this.http.get<IProductListRes>(this.apiUrl + '/newarrival');
  }

  getDeletedProduct() {
    return this.http.get<IProductListRes>(this.apiUrl + '/deleted');
  }

  postProduct(data: FormData) {
    return this.http.post<IProductListRes>(this.apiUrl, data);
  }

  updateProduct(slug: string, data: FormData) {
    return this.http.patch<IProductListRes>(`${this.apiUrl}/${slug}`, data);
  }
}
