import { Injectable } from '@angular/core';

@Injectable()
export class AppDemoService {

  constructor() { }

  test() {
    return 'this is angular-demo.service.ts';
  }

  // get list of products from assets/data/products.json
  getProducts() {
    return fetch('../../../../assets/data/products.json')
      .then(response => response.json())
      .then(data => data.products);
  }

}
