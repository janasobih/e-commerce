import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { env } from '../../../env/env';
import { IFaq } from '../model/faqs.model';

@Injectable({
  providedIn: 'root',
})
export class FaqService {
  constructor(private http: HttpClient) {}

  private apiUrl = env.apiUrl + 'faq';

  getFaq() {
    return this.http.get<IFaq[]>(this.apiUrl);
  }

  addFaq(data: any) {
    return this.http.post<IFaq>(this.apiUrl, data);
  }

  updateFaq(id: string, data: any) {
    return this.http.patch<IFaq>(`${this.apiUrl}/${id}`, data);
  }

  deleteFaq(id: string) {
    return this.http.delete<IFaq>(`${this.apiUrl}/${id}`);
  }
}
