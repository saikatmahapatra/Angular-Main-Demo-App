import { Component } from '@angular/core';

@Component({
  selector: 'app-shopping-cart-main-container',
  standalone: false,
  templateUrl: './shopping-cart-main-container.component.html',
  styleUrl: './shopping-cart-main-container.component.scss',
})
export class ShoppingCartMainContainerComponent {
  cartItemCount = 0;
}
