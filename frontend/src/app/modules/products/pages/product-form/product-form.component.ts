import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css'],
})
export class ProductFormComponent implements OnInit {
  productForm!: FormGroup;

  // 1. CHUYỂN ĐỔI MẢNG THÀNH OBJECT ĐỂ CHỨA ID
  categories = [
    { id: 1, name: 'Áo Thun' },
    { id: 2, name: 'Quần Jean' },
    { id: 3, name: 'Áo Khoác' },
    { id: 4, name: 'Quần short' },
    { id: 5, name: 'Phụ kiện' },
  ];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<ProductFormComponent>,
  ) {}

  ngOnInit(): void {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(5)]],
      categoryId: ['', Validators.required], // 2. ĐỔI TÊN THÀNH categoryId ĐỂ KHỚP VỚI API
      description: [''],
    });
  }

  onSave(): void {
    if (this.productForm.valid) {
      // Dữ liệu lúc này tự động chuẩn form: { name: '...', categoryId: 1, description: '...' }
      this.dialogRef.close(this.productForm.value);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
