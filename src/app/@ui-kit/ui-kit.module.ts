/**
 * UI Kit Module - Standalone Module for All UI Components
 * 
 * This module encapsulates all PrimeNG modules and custom UI wrapper components
 * into a single importable unit that works with both legacy modules and standalone components.
 * 
 * Usage:
 * - Standalone Components: imports: [UiKitModule]
 * - Legacy Modules: imports: [UiKitModule]
 * - Direct wrapper imports available via: import { ButtonComponent } from '@ui-kit'
 */

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// PrimeNG Core Modules
import { AccordionModule } from "primeng/accordion";
import { AutoCompleteModule } from "primeng/autocomplete";
import { BadgeModule } from "primeng/badge";
import { BreadcrumbModule } from "primeng/breadcrumb";
import { ButtonModule } from "primeng/button";
import { DatePicker } from "primeng/datepicker";
import { CardModule } from "primeng/card";
import { CheckboxModule } from "primeng/checkbox";
import { ChipModule } from "primeng/chip";
import { ConfirmPopupModule } from "primeng/confirmpopup";
import { ContextMenuModule } from "primeng/contextmenu";
import { DialogModule } from "primeng/dialog";
import { Select } from "primeng/select";
import { FileUploadModule } from "primeng/fileupload";
import { ToggleSwitch } from "primeng/toggleswitch";
import { InputTextModule } from "primeng/inputtext";
import { TextareaModule } from 'primeng/textarea';
import { KeyFilterModule } from "primeng/keyfilter";
import { ListboxModule } from "primeng/listbox";
import { Message, MessageModule } from "primeng/message";
import { MultiSelectModule } from "primeng/multiselect";
import { Popover } from "primeng/popover";
import { PaginatorModule } from "primeng/paginator";
import { PasswordModule } from "primeng/password";
import { ProgressBarModule } from "primeng/progressbar";
import { RadioButtonModule } from "primeng/radiobutton";
import { RatingModule } from "primeng/rating";
import { SelectButtonModule } from "primeng/selectbutton";
import { SliderModule } from "primeng/slider";
import { SplitterModule } from "primeng/splitter";
import { TableModule } from "primeng/table";
import { ToastModule } from "primeng/toast";
import { TooltipModule } from "primeng/tooltip";
import { TreeSelectModule } from "primeng/treeselect";
import { DividerModule } from 'primeng/divider';
import { StepsModule } from 'primeng/steps';
import { ChartModule } from 'primeng/chart';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { DatePickerModule } from 'primeng/datepicker';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputMaskModule } from 'primeng/inputmask';
import { InputOtpModule } from 'primeng/inputotp';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { Ripple } from "primeng/ripple";
import { EditorModule } from 'primeng/editor';
import { FluidModule } from "primeng/fluid";
import { StyleClassModule } from 'primeng/styleclass';
import { SelectModule } from 'primeng/select';

// Custom UI Wrapper Components (Standalone)
import { ButtonComponent } from "./button/button.component";
import { AlertMessageComponent } from "./alert-message/alert-message.component";
import { CardComponent, CardHeaderDirective, CardBodyDirective, CardFooterDirective } from "./card/card.component";
import { ChartsComponent } from "./charts/charts.component";
import { CheckboxComponent } from "./checkbox/checkbox.component";
import { TableComponent } from "./table/table.component";
import { DatePickerComponent } from "./date-picker/date-picker.component";
import { IconComponent } from "./icon/icon.component";
import { InputComponent } from "./input/input.component";
import { ModalComponent, ModalFooterDirective, ModalHeaderDirective } from "./modal/modal.component";
import { ConfirmModalComponent } from "./confirm-modal/confirm-modal.component";
import { RadioButtonComponent } from "./radio-button/radio-button.component";
import { SelectComponent } from "./select/select.component";
import { TextAreaComponent } from "./text-area/text-area.component";
import { PaginationComponent } from "./pagination/pagination.component";
import { AccordionComponent } from "./accordion/accordion.component";
import { ToolbarComponent } from "./toolbar/toolbar.component";

/**
 * Array of all PrimeNG core modules and directives
 * @internal Use UiKitModule instead for importing
 */
const PRIME_NG_MODULES = [
  ButtonModule,
  Ripple,
  MessageModule,
  Message,
  ChipModule,
  CardModule,
  CheckboxModule,
  InputTextModule,
  KeyFilterModule,
  Popover,
  PaginatorModule,
  TableModule,
  PasswordModule,
  Select,
  RadioButtonModule,
  ProgressBarModule,
  BadgeModule,
  TextareaModule,
  DatePicker,
  SliderModule,
  RatingModule,
  ToggleSwitch,
  ListboxModule,
  AccordionModule,
  ToastModule,
  MultiSelectModule,
  TooltipModule,
  FileUploadModule,
  DialogModule,
  ContextMenuModule,
  SelectButtonModule,
  ConfirmPopupModule,
  AutoCompleteModule,
  SplitterModule,
  BreadcrumbModule,
  TreeSelectModule,
  DividerModule,
  StepsModule,
  ChartModule,
  ToggleSwitchModule,
  DatePickerModule,
  FloatLabelModule,
  InputNumberModule,
  InputMaskModule,
  InputOtpModule,
  InputGroupModule,
  InputGroupAddonModule,
  EditorModule,
  FluidModule,
  StyleClassModule,
  SelectModule
];

/**
 * Array of all custom UI wrapper components
 * @internal Use UiKitModule instead for importing
 */
const UI_WRAPPER_COMPONENTS = [
  AlertMessageComponent,
  ButtonComponent,
  CardComponent,
  CardHeaderDirective,
  CardBodyDirective,
  CardFooterDirective,
  ChartsComponent,
  CheckboxComponent,
  TableComponent,
  DatePickerComponent,
  IconComponent,
  InputComponent,
  ModalComponent,
  ModalFooterDirective,
  ModalHeaderDirective,
  ConfirmModalComponent,
  RadioButtonComponent,
  SelectComponent,
  TextAreaComponent,
  PaginationComponent,
  AccordionComponent,
  ToolbarComponent
];

@NgModule({
  imports: [
    CommonModule,
    ...PRIME_NG_MODULES,
    ...UI_WRAPPER_COMPONENTS
  ],
  exports: [
    ...PRIME_NG_MODULES,
    ...UI_WRAPPER_COMPONENTS
  ]
})
export class UiKitModule { }
