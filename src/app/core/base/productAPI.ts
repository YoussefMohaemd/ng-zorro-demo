import { Observable } from 'rxjs';
import { Product } from '../interfaces/product';
export abstract class ProductsAPI {
  abstract getAllProducts(): Observable<Product[]>;
  abstract getProductById(id: number): Observable<Product | undefined>;
  abstract addProduct(product: Omit<Product, 'id'>): Observable<Product>;
  abstract updateProduct(id: number, product: Product): Observable<Product>;
  abstract deleteProduct(id: number): Observable<void>;
}
