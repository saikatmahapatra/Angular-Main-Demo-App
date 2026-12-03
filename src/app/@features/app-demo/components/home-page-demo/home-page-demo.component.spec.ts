import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HomePageDemoComponent } from './home-page-demo.component';

describe('HomePageDemoComponent', () => {
  let component: HomePageDemoComponent;
  let fixture: ComponentFixture<HomePageDemoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ HomePageDemoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HomePageDemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
