import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { AppButtonSeverity, ButtonComponent } from '../button/button.component';
import { ModalComponent, ModalFooterDirective } from '../modal/modal.component';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  imports: [ModalComponent, ModalFooterDirective, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-modal [(visible)]="visible" [header]="header()" [dismissableMask]="false">
      <p>{{ message() }}</p>

      <div modal-footer class="d-flex flex-wrap gap-2 justify-content-end">
        <app-button severity="secondary" (clickAction)="visible.set(false)">
          {{ cancelLabel() }}
        </app-button>
        <app-button [severity]="confirmSeverity()" (clickAction)="confirm()">
          {{ confirmLabel() }}
        </app-button>
      </div>
    </app-modal>
  `
})
export class ConfirmModalComponent {
  visible = model(false);
  header = input('Confirm');
  message = input('Are you sure?');
  confirmLabel = input('Confirm');
  cancelLabel = input('Cancel');
  confirmSeverity = input<AppButtonSeverity>('primary');
  confirmed = output<void>();

  confirm(): void {
    this.visible.set(false);
    this.confirmed.emit();
  }
}
