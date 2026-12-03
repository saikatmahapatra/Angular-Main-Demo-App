import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopDemoMainContainerComponent } from './shop-demo-main-container.component';

describe('ShopDemoMainContainerComponent', () => {
  let component: ShopDemoMainContainerComponent;
  let fixture: ComponentFixture<ShopDemoMainContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShopDemoMainContainerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShopDemoMainContainerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
