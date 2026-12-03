import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class ShopDemoService {
    constructor(private readonly http: HttpClient) {}

    // get product list from assets/data/products.json just like real API call
    getProducts() {
        return this.http.get('/assets/data/products.json');
    }
}
