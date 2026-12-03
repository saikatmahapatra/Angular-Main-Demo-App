import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product-list',
  standalone: true,
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
})
export class ProductListComponent implements OnInit {
  products: any[] = [];

  constructor() {

  }

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    // this.shopDemoService.getProducts().subscribe((data: any) => {
    //   this.products = data;
    // });
  }
}
