import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MessageService } from 'primeng/api';
import { AlertMessageComponent } from './alert-message/alert-message.component';
import { CardBodyDirective, CardComponent, CardFooterDirective, CardHeaderDirective } from './card/card.component';
import { DatePickerComponent } from './date-picker/date-picker.component';
import { ModalComponent, ModalFooterDirective } from './modal/modal.component';
import { TableComponent } from './table/table.component';

@Component({
  standalone: true,
  imports: [
    AlertMessageComponent, CardComponent, CardBodyDirective, CardFooterDirective, CardHeaderDirective,
    DatePickerComponent, ModalComponent, ModalFooterDirective, TableComponent
  ],
  template: `
    <app-alert-message [detail]="message" [escape]="escape" styleClass="test-message" />
    <app-card lib="prime" title="Card title">
      <div card-header>Card header</div>
      <div card-body>Card body</div>
      <div card-footer>Card footer</div>
    </app-card>
    <app-date-picker [inline]="true">
      <ng-template #date let-date><span class="custom-date">{{ date.day }}</span></ng-template>
    </app-date-picker>
    <app-date-picker [inline]="true" styleClass="default-date-picker" />
    <app-modal [visible]="true" header="Dialog header" [appendTo]="'self'">
      Dialog body
      <div modal-footer>Dialog footer</div>
    </app-modal>
    <app-table caption="People" [dataRows]="rows" [columns]="columns" [actions]="actions" />
  `
})
class MigrationTestHostComponent {
  message = '<b>Important</b>';
  escape = true;
  rows = [{ id: 1, name: 'Ada' }];
  columns = [{ field: 'name', header: 'Name', filterable: true }];
  action = jasmine.createSpy('action');
  actions = [{ label: 'Delete', icon: 'pi pi-trash', onClick: this.action }];
}

describe('PrimeNG 22 wrapper integration', () => {
  let fixture: ComponentFixture<MigrationTestHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MigrationTestHostComponent],
      providers: [MessageService]
    }).compileComponents();
    fixture = TestBed.createComponent(MigrationTestHostComponent);
    fixture.detectChanges();
  });

  it('renders escaped and sanitized HTML messages with the requested class', () => {
    const message = fixture.nativeElement.querySelector('p-message');
    expect(message.classList.contains('test-message')).toBeTrue();
    expect(message.textContent).toContain('<b>Important</b>');
    expect(message.querySelector('b')).toBeNull();

    fixture.componentInstance.escape = false;
    fixture.detectChanges();
    expect(message.querySelector('b')?.textContent).toBe('Important');
  });

  it('renders card and dialog header, body and footer templates', () => {
    const card = fixture.nativeElement.querySelector('p-card');
    expect(card.textContent).toContain('Card header');
    expect(card.textContent).toContain('Card title');
    expect(card.textContent).toContain('Card body');
    expect(card.textContent).toContain('Card footer');

    const dialog = fixture.nativeElement.querySelector('p-dialog');
    expect(dialog.textContent).toContain('Dialog header');
    expect(dialog.textContent).toContain('Dialog body');
    expect(dialog.textContent).toContain('Dialog footer');
  });

  it('renders projected custom dates and table templates and actions', () => {
    expect(fixture.nativeElement.querySelector('p-datepicker .custom-date')).not.toBeNull();
    const defaultPicker: HTMLElement = fixture.nativeElement.querySelector('p-datepicker.default-date-picker');
    expect(defaultPicker.querySelector('.custom-date')).toBeNull();
    expect(defaultPicker.textContent).toMatch(/\d/);

    const table = fixture.nativeElement.querySelector('p-table');
    expect(table.textContent).toContain('People');
    expect(table.textContent).toContain('Name');
    expect(table.textContent).toContain('Ada');
    expect(table.querySelector('p-sort-icon')).not.toBeNull();
    expect(table.querySelector('p-column-filter')).not.toBeNull();
    const button: HTMLButtonElement = table.querySelector('button[aria-label="Delete"]');
    expect(button.querySelector('.pi-trash')).not.toBeNull();
    button.click();
    expect(fixture.componentInstance.action).toHaveBeenCalledWith(fixture.componentInstance.rows[0]);
  });
});
