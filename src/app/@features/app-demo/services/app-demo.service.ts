import { Injectable } from '@angular/core';
import { from, Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Injectable()
export class AppDemoService {

  constructor() { }

  test() {
    return 'this is angular-demo.service.ts';
  }

  // get list of products from assets/data/products.json
  getProducts(): Observable<any[]> {
    return from(fetch('/assets/data/products.json')).pipe(
      switchMap(response => response.json())
    );
  }

}
