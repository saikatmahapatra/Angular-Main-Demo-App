import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppDemoContainerComponent } from './app-demo-container.component';

describe('AppDemoContainerComponent', () => {
  let component: AppDemoContainerComponent;
  let fixture: ComponentFixture<AppDemoContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppDemoContainerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppDemoContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
