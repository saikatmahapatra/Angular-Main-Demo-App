import { Component, OnInit, ChangeDetectionStrategy, input } from '@angular/core';
import { ShopDemoService } from '../../services/shop-demo.service';
import { CommonModule, JsonPipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { Product } from '../../models/product.model';
import { Observable } from 'rxjs';
import { UiKitModule } from '@ui-kit/ui-kit.module';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, JsonPipe, UiKitModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductListComponent implements OnInit {
  products$: Observable<Product[]> = new Observable();
  mycart: Product[] = [];
  constructor(private readonly shopDemoService: ShopDemoService) {
    this.products$ = new Observable();
  }

  ngOnInit() {
    this.products$ = this.shopDemoService.getProducts();
  }

  addToCart(product: Product) {
    if (this.mycart && this.mycart.length > 0) {
      console.log('Current cart:', this.mycart);
      // find if product already exists in cart
      const existingProduct = this.mycart.find(p => p.id === product.id);
      if (existingProduct) {
        existingProduct.qty += 1;
      } else {
        product.qty = 1;
        this.mycart.push(product);
      }
    } else {
      console.log('Cart is empty');
      product.qty = 1;
      this.mycart.push(product);
    }

    this.shopDemoService.updateCart(this.mycart);
  }
}
