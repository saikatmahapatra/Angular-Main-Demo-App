import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ButtonComponent } from '../button/button.component';
import { ModalComponent } from '../modal/modal.component';
import { ConfirmModalComponent } from './confirm-modal.component';

@Component({
  standalone: true,
  imports: [ConfirmModalComponent],
  template: `
    <app-confirm-modal
      [(visible)]="visible"
      header="Delete item?"
      message="This cannot be undone."
      confirmLabel="Delete"
      confirmSeverity="danger"
      (confirmed)="confirmations = confirmations + 1">
    </app-confirm-modal>
  `
})
class TestHostComponent {
  visible = true;
  confirmations = 0;
}

describe('ConfirmModalComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TestHostComponent] }).compileComponents();
    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('displays the configured confirmation and confirms only on Delete', () => {
    const buttons = fixture.debugElement.queryAll(By.directive(ButtonComponent));
    const dialog = fixture.debugElement.query(By.directive(ModalComponent)).componentInstance as ModalComponent;

    expect(dialog.header()).toBe('Delete item?');
    expect(document.body.textContent).toContain('This cannot be undone.');
    expect(buttons[1].nativeElement.textContent).toContain('Delete');
    expect((buttons[1].componentInstance as ButtonComponent).severity()).toBe('danger');

    buttons[1].query(By.css('button')).nativeElement.click();
    fixture.detectChanges();

    expect(host.visible).toBeFalse();
    expect(host.confirmations).toBe(1);
  });

  it('closes on Cancel without confirming', () => {
    const buttons = fixture.debugElement.queryAll(By.directive(ButtonComponent));
    buttons[0].query(By.css('button')).nativeElement.click();
    fixture.detectChanges();

    expect(host.visible).toBeFalse();
    expect(host.confirmations).toBe(0);
  });

  it('propagates dismissal without confirming and disables backdrop dismissal', () => {
    const dialog = fixture.debugElement.query(By.directive(ModalComponent)).componentInstance as ModalComponent;
    expect(dialog.dismissableMask()).toBeFalse();

    dialog.visible.set(false);
    fixture.detectChanges();

    expect(host.visible).toBeFalse();
    expect(host.confirmations).toBe(0);
  });
});
