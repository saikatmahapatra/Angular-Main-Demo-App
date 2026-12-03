import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssetManagementContainerComponent } from './asset-management-container.component';

describe('AssetManagementContainerComponent', () => {
  let component: AssetManagementContainerComponent;
  let fixture: ComponentFixture<AssetManagementContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssetManagementContainerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssetManagementContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

