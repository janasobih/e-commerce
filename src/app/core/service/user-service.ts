import { Injectable } from '@angular/core';
import { env } from '../../../env/env';
import { HttpClient } from '@angular/common/http';
import { IUser, IUserListRes, IUserRes } from '../model/user.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = env.apiUrl + 'user';
  constructor(private http: HttpClient) {}

  getAllUsers() {
    return this.http.get<IUserListRes[]>(this.apiUrl);
  }

  // getUser(id: string) {
  //   return this.http.get<IUserRes>(`${this.apiUrl}/${id}`);
  // }

  updateUser(id: string, body: any) {
    return this.http.patch(`${this.apiUrl}/${id}`, body);
  }

  getProfile() {
    return this.http.get<IUserRes>(`${this.apiUrl}/me`);
  }
}
