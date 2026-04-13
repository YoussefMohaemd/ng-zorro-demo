import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { ProductsService } from '../../../core/services/products.service';
import { map, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, NzCardModule, NzButtonModule, NzIconModule, NzTagModule],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent {
  readonly product$!: import('rxjs').Observable<import('../../../core/interfaces/product').Product | undefined>;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly productsService: ProductsService
  ) {
    this.product$ = this.route.paramMap.pipe(
      map((params) => Number(params.get('id'))),
      switchMap((id) => this.productsService.getProductById(id))
    );
  }
}
