import { Component } from '@angular/core';
import { Product } from '../../models/product.model';
import { ShopDemoService } from '../../services/shop-demo.service';
import { JsonPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-cart',
  standalone: true,
  imports: [],
  templateUrl: './my-cart.component.html',
  styleUrl: './my-cart.component.scss',
})
export class MyCartComponent {
  myCart: Product[] = [];
  cartTotal: string = '0.00';
  constructor(
    private readonly shopDemoService: ShopDemoService,
    private readonly router: Router
  ) {
    this.myCart = this.shopDemoService.myCart();
    this.cartTotal = this.calculateCartTotal().toFixed(2);
  }

  redirectTo(route: string) {
    // Implement your navigation logic here, for example using Angular Router
    console.log(`Redirecting to ${route}`);
    // Example using Angular Router
    this.router.navigate([route]);
  }

  calculateLineAmount(productItem: Product) {
    const price = productItem.pricing.discountedPrice ? productItem.pricing.discountedPrice : productItem.pricing.basePrice;
    const taxAmount = (productItem.pricing.taxRate ? productItem.pricing.taxRate : 0) * price / 100;
    return (price + taxAmount).toFixed(2);
  }

  calculateLineAmountWithQty(productItem: Product) {
    return (parseFloat(this.calculateLineAmount(productItem)) * productItem.qty).toFixed(2);
  }

  calculateCartTotal() {
    return this.myCart.reduce((total, product) => {
      return total + parseFloat(this.calculateLineAmountWithQty(product));
    }, 0);
  }

}
