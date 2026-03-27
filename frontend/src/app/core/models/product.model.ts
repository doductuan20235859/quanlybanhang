// Định nghĩa cấu trúc của từng Mẫu (Variant)
export interface ProductVariant {
  id: number;
  color: string;
  size: string;
  stockQuantity: number;
}

// Định nghĩa cấu trúc của Sản phẩm chính
export interface Product {
  id: number;
  name: string;
  description: string;
  categoryName: string;
  // Một sản phẩm chứa một mảng các mẫu
  variants: ProductVariant[];
}
