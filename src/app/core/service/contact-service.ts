import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IContact } from '../model/contact.model';
import { env } from '../../../env/env';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  constructor(private http: HttpClient) {}

  private apiUrl = env.apiUrl + 'contact';

  getContact() {
    return this.http.get<IContact[]>(this.apiUrl);
  }
}
