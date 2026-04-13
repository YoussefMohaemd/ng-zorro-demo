import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, delay, map, tap } from 'rxjs/operators';
import { Product } from '../interfaces/product';
@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private readonly products$ = new BehaviorSubject<Product[]>([]);
  private loaded = false;

  constructor(private http: HttpClient) {}

  private loadProducts() {
    if (this.loaded) return;

    this.http
      .get<Product[]>('https://fakestoreapi.com/products')
      .pipe(
        catchError(() => of([])),
        tap((products) => {
          this.products$.next(products);
          this.loaded = true;
        }),
      )
      .subscribe();
  }

  getProducts(): Observable<Product[]> {
    this.loadProducts();
    return this.products$.asObservable();
  }

  addProduct(product: Omit<Product, 'id'>): Observable<Product> {
    const newProduct: Product = {
      ...product,
      id: Date.now(),
    };

    this.products$.next([...this.products$.value, newProduct]);
    return of(newProduct);
  }
  getProductById(id: number): Observable<Product | undefined> {
    return this.products$.asObservable().pipe(map((products) => products.find((p) => p.id === id)));
  }
  updateProduct(id: number, product: Product): Observable<Product> {
    const updated: Product = { ...product, id };

    const newList = this.products$.value.map((p) => (p.id === id ? updated : p));

    this.products$.next(newList);
    return of(updated);
  }

  deleteProduct(id: number): Observable<void> {
    this.products$.next(this.products$.value.filter((p) => p.id !== id));
    return of(void 0);
  }
}
