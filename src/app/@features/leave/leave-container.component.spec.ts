import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeaveContainerComponent } from './leave-container.component';

describe('LeaveContainerComponent', () => {
  let component: LeaveContainerComponent;
  let fixture: ComponentFixture<LeaveContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LeaveContainerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeaveContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

