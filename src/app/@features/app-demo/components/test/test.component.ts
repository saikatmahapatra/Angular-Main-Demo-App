import { Component, OnInit, AfterViewInit, ChangeDetectorRef, ViewEncapsulation, Input, ViewChild, ViewChildren, QueryList, signal, ChangeDetectionStrategy } from '@angular/core';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { ContentCardComponent } from '../content-card/content-card.component';
import { ExcelService } from '@core/services/excel.service';
import { Product } from '../../models/product.model';
@Component({
  selector: 'app-test',
  templateUrl: './test.component.html',
  styleUrls: ['./test.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})

export class TestComponent implements OnInit, AfterViewInit {

  // static data for fruits list
  fruits = [
    { name: "Banana", color: "yellow" },
    { name: "Mango", color: "green" },
    { name: "Apple", color: "Red" }
  ];

  // static data for products list
  products: Product[] = [
    { id: 1, name: 'Apple iPhone 15', category: 'Smartphones', unitPrice: 799, stockQty: 50, qty: 1 },
    { id: 2, name: 'Samsung Galaxy S23', category: 'Smartphones', unitPrice: 699, stockQty: 30, qty: 1 },
    { id: 3, name: 'Google Pixel 8', category: 'Smartphones', unitPrice: 599, stockQty: 20, qty: 1 },
    { id: 4, name: 'OnePlus 11', category: 'Smartphones', unitPrice: 699, stockQty: 25, qty: 1 }
  ];

  @Input()
  showShubhead: boolean = false;
  routeData: any;
  msg = '';

  myVal = signal(51);


  dataForExcel: any = [];

  @ViewChild(ContentCardComponent)
  private contentCC !: ContentCardComponent;

  @ViewChildren(ContentCardComponent)
  private childrenContentCard!: QueryList<ContentCardComponent>;

  constructor(
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef,
    private excelService: ExcelService
  ) {

  }

  ngOnInit() {
    this.route.queryParams.subscribe(data => {
      console.log('====>ActivatedRoute=====>', data);
    })
    this.msg = 'ngOnInit called from test.component.ts';
  }

  getVal() {
    return 3;
  }

  ngAfterViewInit() {
    console.log('ViewChild of ContentCardComponent ', this.contentCC);
    console.log('View Children of ContentCardComponent', this.childrenContentCard);

    //ExpressionChangedAfterItHasBeenCheckedError: Expression has changed after it was checked. Previous value: 'ngOnInit called from test.component.ts
    //this.contentCC.message = 'I am a JS developer';
    // This can be fixed by 2 way
    // 1. Chnage this message in ngAfterContentInit
    // 2. manually call chnageDetectoreRef
    this.cd.detectChanges();
  }

  exportToExcel() {
    const fileToExport = this.products.map((item: any) => {
      return {
        "ID": item?.id,
        "NAME": item?.name,
        "CATEGORY": item?.category
      }
    });
    this.excelService.exportToExcel(fileToExport, 'MyFile-' + new Date().getTime());
  }

  updateValue() {
    this.myVal.set(this.myVal() + 1);
  }
}
