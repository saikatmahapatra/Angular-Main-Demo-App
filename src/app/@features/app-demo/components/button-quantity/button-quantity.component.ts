import { Component, OnInit, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-button-quantity',
    templateUrl: './button-quantity.component.html',
    styleUrls: ['./button-quantity.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ButtonQuantityComponent implements OnInit {

  @Input()
  qty!: number;
  @Output() qtyChange = new EventEmitter<number>();


  constructor() {
  }

  ngOnInit() {
  }

  decQty() {
    if (this.qty > 1) {
      this.qty = this.qty - 1;
    } else {
      this.qty = 1;
    }
    this.qtyChange.emit(this.qty);
  }

  incQty() {
    if (this.qty < 5) {
      this.qty += 1;
    }
    this.qtyChange.emit(this.qty);
  }

}
