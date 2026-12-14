import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonComponent } from './button.component';

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('applies the accessible label to the native button', () => {
    fixture.componentRef.setInput('ariaLabel', 'Switch to dark mode');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('button').getAttribute('aria-label')).toBe('Switch to dark mode');
  });
});
