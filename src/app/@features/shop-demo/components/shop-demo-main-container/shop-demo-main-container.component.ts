import { Component, OnInit } from '@angular/core';
import { ShopDemoService } from '../../services/shop-demo.service';
import { ProductListComponent } from '../product-list/product-list.component';
import { MyCartComponent } from '../my-cart/my-cart.component';
import { CheckoutComponent } from '../checkout/checkout.component';
import { OrderStatusComponent } from '../order-status/order-status.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-shop-demo-main-container',
  standalone: true,
  imports: [
    ProductListComponent,
    //MyCartComponent,
    //CheckoutComponent,
    //OrderStatusComponent,
    RouterModule
  ],
  providers: [ShopDemoService],
  templateUrl: './shop-demo-main-container.component.html',
  styleUrl: './shop-demo-main-container.component.scss',
})
export class ShopDemoMainContainerComponent {
  cartItemCount = 0;
  cartItemQtyCount = 0;

  constructor(public shopDemoService: ShopDemoService) {
    const cart = this.shopDemoService.myCart();
    this.cartItemCount = cart.length;
    this.cartItemQtyCount = cart.reduce((acc, item) => acc + item.qty, 0);
  }
}
