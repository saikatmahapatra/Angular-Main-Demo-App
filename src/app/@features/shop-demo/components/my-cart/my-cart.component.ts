import { Component } from '@angular/core';
import { Product } from '../../models/product.model';
import { ShopDemoService } from '../../services/shop-demo.service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-my-cart',
  standalone: true,
  imports: [],
  templateUrl: './my-cart.component.html',
  styleUrl: './my-cart.component.scss',
})
export class MyCartComponent {
  myCart: Product[] = [];
  constructor(
    private readonly shopDemoService: ShopDemoService
  ) {
    this.myCart = this.shopDemoService.myCart();
  }

}
