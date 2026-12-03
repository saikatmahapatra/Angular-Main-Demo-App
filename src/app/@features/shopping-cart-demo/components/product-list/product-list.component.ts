import { Component, OnInit } from '@angular/core';
import { AppDemoService } from '../../../services/app-demo.service';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
})
export class ProductListComponent implements OnInit {
  products: any[] = [];

  constructor(private readonly appDemoService: AppDemoService) {

  }

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this.appDemoService.getProducts().subscribe((data: any) => {
      this.products = data;
    });
  }
}
