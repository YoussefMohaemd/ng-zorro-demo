import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzProgressModule } from 'ng-zorro-antd/progress';

import { ProductsService } from '../../../core/services/products.service';
import { Product } from '../../../core/interfaces/product';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzTableModule,
    NzButtonModule,
    NzInputModule,
    NzModalModule,
    NzCardModule,
    NzIconModule,
    NzGridModule,
    NzProgressModule,
    RouterLink
],
  templateUrl: './products.component.html',
})
export class ProductsComponent {

  products = signal<Product[]>([]);
  isLoading = signal(false);

  modalVisible = false;
  isEditing = signal(false);
  selectedProduct = signal<Product | null>(null);

  searchTerm = signal('');

  productForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private service: ProductsService,
    private message: NzMessageService,
  ) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],   // FIX FakeStore API
      description: ['', Validators.required],
      price: [0, Validators.required],
      category: [''],
      image: ['https://via.placeholder.com/150'],
    });

    this.load();
  }

  // LOAD
  load() {
    this.isLoading.set(true);

    this.service.getProducts().subscribe({
      next: (res) => {
        this.products.set(res || []);
        this.isLoading.set(false);
      },
      error: () => {
        this.message.error('Failed to load products');
        this.isLoading.set(false);
      },
    });
  }

  // SEARCH
  onSearchChange(value: string) {
    this.searchTerm.set(value);
  }

  // FILTER
  filteredProducts = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();

    return this.products().filter(p =>
      p.name?.toLowerCase().includes(term) ||
      p.category?.toLowerCase().includes(term)
    );
  });

  // KPI
  totalRevenue = computed(() =>
    this.products().reduce((sum, p) => sum + (p.price || 0), 0)
  );

  // MODAL
openModal(product?: Product) {
  this.modalVisible = true;

  if (product) {
    this.isEditing.set(true);
    this.selectedProduct.set(product);

    this.productForm.patchValue({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
    });
  } else {
    this.isEditing.set(false);
    this.selectedProduct.set(null);

    this.productForm.reset({
      name: '',
      description: '',
      price: 0,
      category: '',
      image: 'https://via.placeholder.com/150',
    });
  }
}

  closeModal() {
    this.modalVisible = false;
    this.productForm.reset();
  }

  // SUBMIT
  submitForm() {
    if (this.productForm.invalid) return;

    const data = this.productForm.value;

    const req = this.isEditing()
      ? this.service.updateProduct(this.selectedProduct()!.id, data)
      : this.service.addProduct(data);

    req.subscribe({
      next: (res) => {
        this.message.success('Success');

        if (this.isEditing()) {
          this.products.set(
            this.products().map(p => p.id === res.id ? res : p)
          );
        } else {
          this.products.set([res, ...this.products()]);
        }

        this.closeModal();
      },
      error: () => this.message.error('Error'),
    });
  }

  // DELETE
  deleteProduct(product: Product) {
    this.service.deleteProduct(product.id).subscribe({
      next: () => {
        this.products.set(this.products().filter(p => p.id !== product.id));
        this.message.success('Deleted');
      },
      error: () => this.message.error('Delete failed'),
    });
  }
uniqueCategoriesCount = computed(() => {
  const categories = this.products()
    .map(p => p.category)
    .filter(Boolean);

  return new Set(categories).size;
});
  trackByFn = (_: number, item: Product) => item.id;
}