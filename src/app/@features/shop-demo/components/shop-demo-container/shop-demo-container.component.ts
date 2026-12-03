import { Component, OnInit, computed } from '@angular/core';
import { ShopDemoService } from '../../services/shop-demo.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-shop-demo-main-container',
  standalone: true,
  imports: [
    RouterModule
  ],
  providers: [ShopDemoService],
  templateUrl: './shop-demo-container.component.html',
  styleUrl: './shop-demo-container.component.scss',
})
export class ShopDemoContainerComponent {
  cartItemCount = computed(() => this.shopDemoService.myCart().length);
  cartItemQtyCount = computed(() => 
    this.shopDemoService.myCart().reduce((acc, item) => acc + (item.qty || 0), 0)
  );

  constructor(public shopDemoService: ShopDemoService) {}
}
