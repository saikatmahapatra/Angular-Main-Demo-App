import { Component, OnInit } from '@angular/core';
import { ShopDemoService } from '../../services/shop-demo.service';
import { CommonModule, JsonPipe } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, JsonPipe],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  constructor(private readonly shopDemoService: ShopDemoService) {

  }

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this.shopDemoService.getProducts().subscribe((data: Product[]) => {
      this.products = data;
      console.log('Products:', this.products);
    });
  }
}
