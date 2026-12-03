import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ShopDemoService {
    constructor(private readonly http: HttpClient) {}

    // get product list from assets/data/products.json just like real API call
    getProducts(): Observable<any[]> {
        return this.http.get<any[]>('/assets/data/products.json');
    }
}
