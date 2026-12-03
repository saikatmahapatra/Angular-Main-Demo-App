import { TestBed } from '@angular/core/testing';

import { ShopDemoService } from './shop-demo.service';

describe('ShopDemoService', () => {
  let service: ShopDemoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ShopDemoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
