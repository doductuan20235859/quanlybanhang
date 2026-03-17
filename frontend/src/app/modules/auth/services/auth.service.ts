import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators'; // Import toán tử tap của RxJS

// Định nghĩa Interface (Hợp đồng dữ liệu) để TypeScript hỗ trợ gợi ý code
export interface LoginResponse {
  token: string;
}

@Injectable({
  providedIn: 'root', // Đảm bảo toàn ứng dụng chỉ dùng chung 1 "Phòng an ninh" này
})
export class AuthService {
  // Đường dẫn API lấy từ Fake Store
  private apiUrl = 'https://fakestoreapi.com/auth/login';

  // Đặt tên key lưu trong localStorage thành một hằng số để tránh gõ sai chính tả
  private readonly TOKEN_KEY = 'sale_management_token';

  // Tiêm HttpClient vào qua Dependency Injection
  constructor(private http: HttpClient) {}

  /**
   * 1. Hàm Đăng nhập
   * Gửi username/password lên server và tự động lưu token nếu thành công
   */
  login(username: string, password: string): Observable<LoginResponse> {
    const body = { username, password };

    return this.http.post<LoginResponse>(this.apiUrl, body).pipe(
      // tap() là một "đường ống" phụ của RxJS.
      // Nó cho phép ta làm một việc gì đó (như lưu localStorage)
      // mà KHÔNG làm thay đổi luồng dữ liệu đang trả về cho Component.
      tap((response) => {
        if (response && response.token) {
          this.setToken(response.token);
        }
      }),
    );
  }

  /**
   * 2. Hàm lưu Token (Dùng nội bộ trong Service)
   */
  private setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  /**
   * 3. Hàm lấy Token ra (Dùng sau này khi cần gọi các API yêu cầu quyền)
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * 4. Hàm kiểm tra trạng thái đăng nhập (Rất quan trọng cho Guard)
   * Trả về true nếu có token, false nếu không có
   */
  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  /**
   * 5. Hàm Đăng xuất
   */
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }
}
