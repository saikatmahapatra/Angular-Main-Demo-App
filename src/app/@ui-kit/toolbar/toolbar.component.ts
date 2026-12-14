import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy, contentChild, Directive, input, TemplateRef } from '@angular/core';
// @Directive({
//   selector: '[card-body]',
//   standalone: true
// })
export class ToolbarBodyDirective { }
@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card" [ngClass]="styleClass()" [ngStyle]="style()" style="padding: 0.5rem">
      <div class="card-body" [ngClass]="inBody() ? 'px-0 py-0' : ''">
        <div class="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center w-100 gap-3">
          @if (startTpl()) {
            <div class="toolbar-start d-flex flex-wrap flex-sm-nowrap align-items-sm-center gap-2 gap-md-0">
              <ng-container *ngTemplateOutlet="startTpl()!"></ng-container>
            </div>
          }

          @if (middleTpl()) {
            <div class="toolbar-middle flex-grow-1 d-flex flex-wrap flex-sm-nowrap justify-content-md-center align-items-sm-center gap-2 gap-md-0">
              <ng-container *ngTemplateOutlet="middleTpl()!"></ng-container>
            </div>
          }

          @if (endTpl()) {
            <div class="toolbar-end d-flex flex-wrap flex-sm-nowrap justify-content-sm-end align-items-md-center gap-2 gap-md-0 ms-md-auto">
              <ng-container *ngTemplateOutlet="endTpl()!"></ng-container>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    .toolbar-start, .toolbar-middle, .toolbar-end {
      min-width: 0;
      max-width: 100%;
    }
  `,
})
export class ToolbarComponent {
  protected readonly startTpl = contentChild<TemplateRef<unknown>>('start');
  protected readonly middleTpl = contentChild<TemplateRef<unknown>>('middle');
  protected readonly endTpl = contentChild<TemplateRef<unknown>>('end');
  styleClass = input<string>('');
  inBody = input<boolean>(true);
  style = input<Record<string, string>>({});
}
