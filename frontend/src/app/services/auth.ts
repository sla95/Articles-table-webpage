import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  url = 'http://localhost:8000/api'

  constructor(private http: HttpClient) {}

  register(data: any) {
    return this.http.post<any>(`${this.url}/register`, data);
  }

  login(data: any) {
    return this.http.post<any>(`${this.url}/login`, data);
  }

  logout() {
    return this.http.post(`${this.url}/logout`, {});
  }

  saveToken(token: string) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  }

  getToken() {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  removeToken() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
  }

  isLoggedIn() {
    return !!this.getToken();
  }
}
