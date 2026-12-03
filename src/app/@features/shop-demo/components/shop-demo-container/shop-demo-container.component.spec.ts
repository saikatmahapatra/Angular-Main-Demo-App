import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopDemoContainerComponent } from './shop-demo-container.component';

describe('ShopDemoContainerComponent', () => {
  let component: ShopDemoContainerComponent;
  let fixture: ComponentFixture<ShopDemoContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShopDemoContainerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShopDemoContainerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
