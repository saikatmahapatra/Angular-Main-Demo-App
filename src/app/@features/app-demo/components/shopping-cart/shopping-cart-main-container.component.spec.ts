import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoppingCartMainContainerComponent } from './shopping-cart-main-container.component';

describe('ShoppingCartMainContainerComponent', () => {
  let component: ShoppingCartMainContainerComponent;
  let fixture: ComponentFixture<ShoppingCartMainContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShoppingCartMainContainerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShoppingCartMainContainerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
