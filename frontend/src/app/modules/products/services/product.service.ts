import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from 'src/app/core/models/product.model';

@Injectable({
  providedIn: 'root', // Đảm bảo toàn app dùng chung 1 instance này
})
export class ProductService {
  // Đường dẫn API .NET của bạn
  private apiUrl = 'https://localhost:5001/api/Products';

  constructor(private http: HttpClient) {}

  /**
   * Hàm lấy danh sách tất cả sản phẩm
   * Sẽ trả về một Observable chứa mảng Product
   */
  getProducts(): Observable<Product[]> {
    // Nhờ Interceptor lúc nãy đã viết, token sẽ tự động được kẹp vào đây
    return this.http.get<Product[]>(this.apiUrl);
  }
  addProduct(productData: any): Observable<any> {
    return this.http.post(this.apiUrl, productData);
  }
  updateStock(payload: {
    productId: number;
    color: string;
    size: string;
    stockQuantity: number;
  }): Observable<any> {
    return this.http.patch(`${this.apiUrl}/update-stock`, payload);
  }
  addVariant(payload: {
    productId: number;
    color: string;
    size: string;
    stockQuantity: number;
  }): Observable<any> {
    return this.http.post(`${this.apiUrl}/variants`, payload);
  }
}
