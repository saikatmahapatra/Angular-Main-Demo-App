/**
 * UI-KIT Module Barrel Export
 * 
 * This barrel file provides the primary export for the UI-KIT module.
 * All PrimeNG modules and custom UI wrapper components are encapsulated
 * in the UiKitModule for clean, maintainable imports.
 * 
 * USAGE:
 * - import { UiKitModule } from '@ui-kit'
 * - Use in standalone components: imports: [UiKitModule]
 * - Use in legacy modules: imports: [UiKitModule]
 * 
 * Individual component imports:
 * - import { ButtonComponent } from '@ui-kit/button/button.component'
 * - import { InputComponent } from '@ui-kit/input/input.component'
 */

export { UiKitModule } from './ui-kit.module';

// Individual component exports for granular imports
export * from "./button/button.component";
export * from "./alert-message/alert-message.component";
export * from "./card/card.component";
export * from "./charts/charts.component";
export * from "./checkbox/checkbox.component";
export * from "./table/table.component";
export * from "./date-picker/date-picker.component";
export * from "./icon/icon.component";
export * from "./input/input.component";
export * from "./modal/modal.component";
export * from "./confirm-modal/confirm-modal.component";
export * from "./radio-button/radio-button.component";
export * from "./select/select.component";
export * from "./text-area/text-area.component";
export * from "./pagination/pagination.component";
export * from "./accordion/accordion.component";
export * from "./toolbar/toolbar.component";