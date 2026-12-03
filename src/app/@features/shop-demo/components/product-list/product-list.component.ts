import { Component, OnInit } from '@angular/core';
import { ShopDemoService } from '../../services/shop-demo.service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [JsonPipe],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
})
export class ProductListComponent implements OnInit {
  products: any[] = [];
  constructor(private readonly shopDemoService: ShopDemoService) {

  }

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this.shopDemoService.getProducts().subscribe((data: any) => {
      this.products = data;
      console.log('Products:', this.products);
    });
  }
}
