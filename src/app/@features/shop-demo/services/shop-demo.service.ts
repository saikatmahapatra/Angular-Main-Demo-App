import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
    providedIn: 'root'
})
export class ShopDemoService {

    // private writable signal to protect state
    private myCartSignal = signal<Product[]>([]);

    // public readonly signal to expose state (receiver component)
    readonly myCart = this.myCartSignal.asReadonly();

    constructor(private readonly http: HttpClient) { }

    getProducts() {
        return this.http.get<Product[]>('/assets/data/products.json');
    }

    updateCart(cart: Product[]) {
        this.myCartSignal.set(cart);
    }
}
