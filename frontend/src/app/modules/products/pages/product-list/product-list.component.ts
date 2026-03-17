import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}
@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  isLoading: boolean = true; // Biến để làm hiệu ứng loading
  constructor(private http: HttpClient) {}
  ngOnInit(): void {
    this.fetchProducts();
  }
  fetchProducts() {
    this.http.get<Product[]>('https://fakestoreapi.com/products').subscribe(
      (data) => {
        this.products = data;
        this.isLoading = false; // Tắt hiệu ứng loading khi đã có dữ liệu
      },
      (error) => {
        console.error('Lỗi khi lấy dữ liệu sản phẩm:', error);
        this.isLoading = false; // Tắt hiệu ứng loading dù có lỗi
      },
    );
  }
}
