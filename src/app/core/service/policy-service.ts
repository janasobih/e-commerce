import { IPolicy } from './../model/policy.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { env } from '../../../env/env';

@Injectable({
  providedIn: 'root',
})
export class PolicyService {
  constructor(private http: HttpClient) {}

  private apiUrl = env.apiUrl + 'policy';

  getPolicy() {
    return this.http.get<IPolicy[]>(this.apiUrl);
  }

  addPolicy(data: any) {
    return this.http.post<IPolicy>(this.apiUrl, data);
  }

  updatePolicy(id: string, data: any) {
    return this.http.patch<IPolicy>(`${this.apiUrl}/${id}`, data);
  }

  deletePolicy(id: string) {
    return this.http.delete<IPolicy>(`${this.apiUrl}/${id}`);
  }
}
