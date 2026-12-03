import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ShopDemoService } from '../../services/shop-demo.service';
import { CommonModule, JsonPipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { Product } from '../../models/product.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, JsonPipe],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductListComponent implements OnInit {
  products$ : Observable<Product[]> = new Observable();
  
  constructor(private readonly shopDemoService: ShopDemoService) {
    this.products$ = new Observable();
  }

  ngOnInit() {
    this.products$ = this.shopDemoService.getProducts();
  }
}
