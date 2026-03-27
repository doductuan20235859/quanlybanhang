import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface LoginResponse {
  token: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // ĐÃ SỬA: Thay đổi địa chỉ trỏ về Backend Local của bạn
  // Lưu ý: Cổng 5001 thường là mặc định của .NET Core / C#
  private apiUrl = 'https://localhost:5001/api/Auth/login';

  private readonly TOKEN_KEY = 'sale_management_token';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResponse> {
    const body = { username, password };

    return this.http.post<LoginResponse>(this.apiUrl, body).pipe(
      tap((response) => {
        if (response && response.token) {
          this.setToken(response.token);
        }
      }),
    );
  }

  private setToken(token: string): void {
    sessionStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  logout(): void {
    sessionStorage.removeItem(this.TOKEN_KEY);
  }
}
