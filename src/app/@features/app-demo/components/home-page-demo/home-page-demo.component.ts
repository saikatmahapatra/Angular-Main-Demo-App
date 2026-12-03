import { Component, OnInit, AfterViewInit, ChangeDetectorRef, ViewEncapsulation, Input, ViewChild, ViewChildren, QueryList, signal, ChangeDetectionStrategy } from '@angular/core';
import { AppDemoService } from '../../services/app-demo.service';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { ContentCardComponent } from '../content-card/content-card.component';
import { ExcelService } from '@core/services/excel.service';
import { Product } from '../../models/product.model';
@Component({
  selector: 'app-home-page-demo',
  templateUrl: './home-page-demo.component.html',
  styleUrls: ['./home-page-demo.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})

export class HomePageDemoComponent implements OnInit, AfterViewInit {
  clickMessage = '';
  keyUpInputData = '';
  btnHidden = true;
  buttonCss = 'btn-primary';
  isDisabled = false;
  userName = 'johnsmith';
  inputVal: any;
  myClassExpression: any = 'text-danger mx-3 text-underline';
  isDanger = true;
  productQty = 2;

  // static data for fruits list
  fruits = [
    { name: "Banana", color: "yellow" },
    { name: "Mango", color: "green" },
    { name: "Apple", color: "Red" }
  ];

  // static data for products list (use for all demo)
  products: Product[] = [
    { id: 1, name: 'Apple iPhone 15', category: 'Smartphones', unitPrice: 799, currency: 'USD', stockQty: 50, qty: 1 },
    { id: 2, name: 'Samsung Galaxy S23', category: 'Smartphones', unitPrice: 699, currency: 'USD', stockQty: 37, qty: 1 },
    { id: 3, name: 'Google Pixel 8', category: 'Smartphones', unitPrice: 599, currency: 'USD', stockQty: 21, qty: 1 },
    { id: 5, name: 'Denim Color Jeans', category: 'Clothing', unitPrice: 99, currency: 'USD', stockQty: 8, qty: 1 },
    { id: 6, name: 'Nike Running Shoes', category: 'Footwear', unitPrice: 120, currency: 'USD', stockQty: 17, qty: 0 }
  ];

  // customers
  customers: any[] = [];

  birthday = new Date(1988, 3, 15);
  name = 'Saikat Mahapatra';
  productPrice = 1999.3;
  users: any[] = [];
  homeLoan = 7;

  /**
   * Order By Pipe
   */
  order: string = 'name'; //default orderby key name of a collection
  reverse: boolean = false;
  //Collection - It can be returned by any service
  students: any[] = [
    { id: 1, name: 'Saikat', mobile: '1234567890', age: 30 },
    { id: 5, name: 'Suman', mobile: '7003700300', age: 12 },
    { id: 2, name: 'Mike', mobile: '99802545454', age: 21 },
    { id: 3, name: 'Julie', mobile: '7001202313', age: 29 },
    { id: 4, name: 'Adam', mobile: '9830098310', age: 35 },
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
    private appDemoService: AppDemoService,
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

    this.getCustomers();
  }

  getVal() {
    return 3;
  }

  buttonClick(event: any) {
    console.log(event);
    this.clickMessage = 'You have clicked button value';
  }

  onInputFocus(event: any) {
    console.log(event);
    this.keyUpInputData = 'Focus Event===>' + event.target.value;
  }

  onInputKeyUp(event: any) {
    console.log(event);
    this.keyUpInputData = 'Keyup Event===>' + event.target.value;
    console.log(this.keyUpInputData);
  }

  onInputBlur(event: any) {
    console.log(event);
    this.keyUpInputData = 'Blur Event===>' + event.target.value;
  }

  getValue(event: any): string {
    this.inputVal = (event.target as HTMLInputElement).value;
    return this.inputVal;
  }

  //On clicking table header make it order
  setOrder(value: string) {
    if (this.order === value) {
      this.reverse = !this.reverse;
    }

    this.order = value;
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

  getCustomers() {
    this.appDemoService.getCustomers().subscribe((data: any) => {
      this.customers = data;
    });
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
