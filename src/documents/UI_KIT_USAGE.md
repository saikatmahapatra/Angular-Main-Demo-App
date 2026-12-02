/**
 * UI-KIT Module Usage Guide
 * 
 * This guide explains how to use the UiKitModule in your Angular application.
 * The module works seamlessly with both legacy NgModules and modern standalone components.
 */

// ============================================================
// RECOMMENDED: Using UiKitModule (Best Practice)
// ============================================================

// 1. IN STANDALONE COMPONENTS
// ============================================================
import { Component } from '@angular/core';
import { UiKitModule } from '@ui-kit/ui-kit.module';
import { ButtonComponent } from '@ui-kit/button/button.component';

@Component({
  selector: 'app-example-standalone',
  standalone: true,
  imports: [UiKitModule], // ✓ Import the entire UI Kit module
  template: `
    <app-button text="Click me"></app-button>
  `
})
export class ExampleStandaloneComponent {}

// 2. IN LEGACY NgModules
// ============================================================
import { NgModule } from '@angular/core';
import { UiKitModule } from '@ui-kit/ui-kit.module';

@NgModule({
  declarations: [/* your components */],
  imports: [UiKitModule] // ✓ Import the entire UI Kit module
})
export class MyFeatureModule {}

// 3. GRANULAR IMPORTS (Individual Components)
// ============================================================
// If you want to import only specific components for tree-shaking:

import { ButtonComponent } from '@ui-kit/button/button.component';
import { InputComponent } from '@ui-kit/input/input.component';
import { SelectComponent } from '@ui-kit/select/select.component';

@Component({
  selector: 'app-example-granular',
  standalone: true,
  imports: [
    ButtonComponent,
    InputComponent,
    SelectComponent
  ],
  template: `
    <app-button text="Custom"></app-button>
  `
})
export class ExampleGranularComponent {}

// ============================================================
// LEGACY (Deprecated): Using APP_UI_KIT Array
// ============================================================

// ⚠️ DEPRECATED - Only use if you can't refactor to UiKitModule
// This is maintained for backward compatibility only

import { APP_UI_KIT } from '@ui-kit';

@NgModule({
  imports: [APP_UI_KIT] // ❌ Not recommended - use UiKitModule instead
})
export class OldStyleModule {}

// ============================================================
// MIGRATION PATH: From APP_UI_KIT to UiKitModule
// ============================================================

// BEFORE (Deprecated):
// import { APP_UI_KIT } from '@ui-kit';
// @NgModule({ imports: [APP_UI_KIT] })
// export class MyModule {}

// AFTER (Recommended):
// import { UiKitModule } from '@ui-kit';
// @NgModule({ imports: [UiKitModule] })
// export class MyModule {}

// ============================================================
// WHAT'S INCLUDED IN UiKitModule
// ============================================================

// PrimeNG Modules:
// - ButtonModule, CardModule, CheckboxModule, InputTextModule
// - TableModule, PaginatorModule, DialogModule, ToastModule
// - AccordionModule, DatePickerModule, SelectModule
// - And 40+ more PrimeNG components & directives

// Custom UI Wrapper Components:
// - AlertMessageComponent
// - ButtonComponent
// - CardComponent (with directives)
// - ChartsComponent
// - CheckboxComponent
// - DataTableComponent
// - DatePickerComponent
// - IconComponent
// - InputComponent
// - ModalComponent (with directives)
// - RadioButtonComponent
// - SelectComponent
// - TextAreaComponent
// - PaginationComponent
// - AccordionComponent
// - ToolbarComponent
// - And more...

// ============================================================
// BENEFITS OF UiKitModule
// ============================================================

// ✓ Single import point for all UI components
// ✓ Works with both standalone components and NgModules
// ✓ Easier to maintain and understand
// ✓ Better tree-shaking when combined with granular imports
// ✓ Cleaner than array-based approach
// ✓ Follows Angular best practices
// ✓ Backward compatible with existing code

// ============================================================
// TROUBLESHOOTING
// ============================================================

// Q: I get "not an NgModule" error
// A: Make sure you're importing UiKitModule, not the index file arrays
//    import { UiKitModule } from '@ui-kit/ui-kit.module'
//    NOT: import { APP_UI_KIT } from '@ui-kit'

// Q: I want to import only specific components for tree-shaking
// A: Use granular imports:
//    import { ButtonComponent } from '@ui-kit/button/button.component'

// Q: My app is still using APP_UI_KIT
// A: That's okay for now, but plan to migrate to UiKitModule
//    It's maintained for backward compatibility

// Q: I need to extend a UI component with custom styling
// A: Import the component and create a wrapper:
//    @Component({
//      selector: 'app-custom-button',
//      template: '<app-button [style]="customStyle"></app-button>'
//    })
