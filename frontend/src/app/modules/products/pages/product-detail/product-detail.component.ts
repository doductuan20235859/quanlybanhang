import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar'; // Import SnackBar
import { forkJoin } from 'rxjs';
import { ProductVariant } from 'src/app/core/models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css'],
})
export class ProductDetailComponent implements OnInit {
  hasChanged = false;
  displayedColumns: string[] = ['size', 'color', 'stockQuantity', 'actions'];
  showAddForm = false;
  variantForm!: FormGroup;
  predefinedSizes: string[] = [
    'S',
    'M',
    'L',
    'XL',
    '2XL',
    '3XL',
    '4XL',
    'Freesize',
  ];

  // BẢN SAO DỮ LIỆU: Mọi thao tác sẽ làm trên mảng này để không ảnh hưởng đến bản gốc
  localVariants: ProductVariant[] = [];

  pendingChanges = new Map<string, any>();
  isSaving = false;

  constructor(
    public dialogRef: MatDialogRef<ProductDetailComponent>,
    @Inject(MAT_DIALOG_DATA)
    public data: {
      productId: number;
      productName: string;
      variants: ProductVariant[];
    },
    private fb: FormBuilder,
    private productService: ProductService,
    private snackBar: MatSnackBar, // Tiêm công cụ thông báo vào
  ) {}

  ngOnInit() {
    // 💡 TẠO BẢN SAO (Deep Copy): Cắt đứt hoàn toàn liên kết với trang bên ngoài
    this.localVariants = JSON.parse(JSON.stringify(this.data.variants));

    this.variantForm = this.fb.group({
      color: ['', Validators.required],
      size: ['', Validators.required],
      stockQuantity: [1, [Validators.required, Validators.min(1)]],
    });
  }

  // --- HÀM PHỤ TRỢ: HIỂN THỊ THÔNG BÁO ---
  private showNotification(message: string, isError: boolean = false) {
    this.snackBar.open(message, 'Đóng', {
      duration: 3000, // Tự tắt sau 3 giây
      horizontalPosition: 'right',
      verticalPosition: 'bottom',
      panelClass: isError ? ['error-snackbar'] : ['success-snackbar'],
    });
  }

  // --- LOGIC: TĂNG GIẢM SỐ LƯỢNG (SỬA TRÊN BẢN SAO) ---
  increaseStock(variant: ProductVariant) {
    variant.stockQuantity++;
    this.markAsChanged(variant);
  }

  decreaseStock(variant: ProductVariant) {
    if (variant.stockQuantity > 0) {
      variant.stockQuantity--;
      this.markAsChanged(variant);
    }
  }

  private markAsChanged(variant: ProductVariant) {
    const key = `${variant.color}-${variant.size}`;
    this.pendingChanges.set(key, {
      productId: this.data.productId,
      color: variant.color,
      size: variant.size,
      stockQuantity: variant.stockQuantity,
    });
  }

  // --- LOGIC: LƯU KHO (GỌI API PATCH) ---
  saveAllChanges() {
    if (this.pendingChanges.size === 0) {
      this.dialogRef.close();
      return;
    }

    this.isSaving = true;
    const apiRequests: any[] = [];
    this.pendingChanges.forEach((payload) => {
      apiRequests.push(this.productService.updateStock(payload));
    });

    forkJoin(apiRequests).subscribe({
      next: (responses: any[]) => {
        // Lấy câu message từ .NET ("Đã cập nhật số lượng tồn kho thành công!")
        const msg = responses[0]?.message || 'Cập nhật kho thành công!';
        this.showNotification(msg);

        this.pendingChanges.clear();
        this.dialogRef.close(true); // Trả về true để trang bên ngoài tự F5 lại danh sách
      },
      error: (err) => {
        console.error(err);
        this.showNotification('Có lỗi xảy ra khi lưu số lượng!', true);
        this.isSaving = false;
      },
    });
  }

  // --- LOGIC: THÊM MỚI (GỌI API POST) ---
  toggleAddForm() {
    this.showAddForm = !this.showAddForm;
    if (!this.showAddForm) {
      this.variantForm.reset({ stockQuantity: 1 });
    }
  }

  saveVariant() {
    if (this.variantForm.valid) {
      this.isSaving = true;
      const formValues = this.variantForm.value;
      const payload = {
        productId: this.data.productId,
        color: formValues.color,
        size: formValues.size,
        stockQuantity: formValues.stockQuantity,
      };

      this.productService.addVariant(payload).subscribe({
        // Nếu API trả về 200 OK (Chứa thông tin ID mới tạo)
        next: (response) => {
          this.showNotification('Đã thêm phân loại mới!');

          // Đẩy object từ .NET trả về thẳng vào BẢN SAO để vẽ lại bảng
          this.localVariants = [...this.localVariants, response];
          this.hasChanged = true;
          this.toggleAddForm();
          this.isSaving = false;
        },
        // Nếu API trả về Lỗi (Trùng Size/Màu)
        error: (err) => {
          // Lấy câu chữ cảnh báo của .NET ném ra
          const errorMsg =
            typeof err.error === 'string'
              ? err.error
              : 'Thêm thất bại. Vui lòng kiểm tra lại!';
          this.showNotification(errorMsg, true);
          this.isSaving = false;
        },
      });
    }
  }

  closeDialog(): void {
    this.dialogRef.close(this.hasChanged);
  }
}
