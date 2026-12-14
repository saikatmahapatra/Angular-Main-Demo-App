import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToolbarComponent } from './toolbar.component';

@Component({
  imports: [ToolbarComponent],
  template: `
    <app-toolbar>
      @if (showStart) {
        <ng-template #start><button>Start</button></ng-template>
      }
      @if (showMiddle) {
        <ng-template #middle><input aria-label="Middle"></ng-template>
      }
      @if (showEnd) {
        <ng-template #end><button>End</button></ng-template>
      }
    </app-toolbar>
  `
})
class ToolbarTestHostComponent {
  showStart = true;
  showMiddle = true;
  showEnd = true;
}

describe('ToolbarComponent', () => {
  let component: ToolbarComponent;
  let fixture: ComponentFixture<ToolbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToolbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToolbarComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders only the supplied sections in order for every combination', async () => {
    for (let mask = 1; mask < 8; mask++) {
      const hostFixture = TestBed.createComponent(ToolbarTestHostComponent);
      const host = hostFixture.componentInstance;
      host.showStart = (mask & 1) !== 0;
      host.showMiddle = (mask & 2) !== 0;
      host.showEnd = (mask & 4) !== 0;
      hostFixture.detectChanges();
      await hostFixture.whenStable();

      const sections = Array.from(
        hostFixture.nativeElement.querySelectorAll('.toolbar-start, .toolbar-middle, .toolbar-end')
      ) as HTMLElement[];
      const expected = [
        host.showStart ? 'toolbar-start' : null,
        host.showMiddle ? 'toolbar-middle' : null,
        host.showEnd ? 'toolbar-end' : null
      ].filter((name): name is string => name !== null);

      expect(sections.map(section => expected.find(name => section.classList.contains(name))))
        .withContext(`section mask ${mask}`).toEqual(expected);
      expect(sections.every(section => section.children.length > 0))
        .withContext(`section mask ${mask}`).toBeTrue();
      hostFixture.destroy();
    }
  });
});
