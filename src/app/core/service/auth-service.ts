import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { env } from '../../../env/env';
import { IAuthLogin, IAuthLoginRes, IAuthSignUp, IJwt } from '../model/auth.model';
import { BehaviorSubject, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { CartService } from './cart-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  apiUrl = env.apiUrl + 'auth/login';

  private isAuthanticate = new BehaviorSubject<string | null>(null);

  isUser() {
    const token = this.getToken();
    if (token) {
      const decoded = this.jwtDecoding(token);
      if (decoded) {
        return decoded.role;
      }
    }
    return null;
  }

  isLogedIn() {
    return this.isAuthanticate.asObservable();
  }

  onInitAuth() {
    const token = this.getToken();

    if (token) {
      const decoded = this.jwtDecoding(token);

      if (decoded) {
        this.isAuthanticate.next(decoded.name);
        return;
      }
    }

    this.isAuthanticate.next(null);
  }

  login(data: IAuthLogin) {
    return this.http.post<IAuthLoginRes>(this.apiUrl, data).pipe(
      tap((res) => {
        const token = res.jwt;
        this.storeToken(token);
        const decodedToken = this.jwtDecoding(token);
        if (decodedToken) {
          this.setUserLogin(decodedToken.name);
          if (decodedToken.role === 'user') {
            this.router.navigate(['/home']);
          } else {
            this.router.navigate(['/dashboard', 'home']);
          }
        }
      }),
    );
  }

  setUserLogin(name: string) {
    this.isAuthanticate.next(name);
  }

  jwtDecoding(token: string): IJwt | null {
    try {
      const decode = jwtDecode<IJwt>(token);
      if (!decode) {
        return null;
      } else {
        const expiry = decode.exp * 1000;
        if (Date.now() > expiry) {
          return null;
        }
      }
      return decode;
    } catch (err) {
      console.log(err);
      return null;
    }
  }

  private token_key = 'token';
  private storeToken(token: string) {
    localStorage.setItem(this.token_key, token);
  }

  getToken() {
    return localStorage.getItem(this.token_key);
  }

  private deletedToken() {
    localStorage.removeItem(this.token_key);
  }

  logout() {
    this.deletedToken();
    this.isAuthanticate.next(null);
    this.router.navigate(['/home']);
  }

  signup(data: IAuthSignUp) {
    return this.http.post(env.apiUrl + 'user', data);
  }
}
