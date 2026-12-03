export interface ProductCategory {
  id: number;
  name: string;
  slug: string;
  parent?: ProductCategoryParent;
}

export interface ProductCategoryParent {
  id: number;
  name: string;
  slug: string;
}

export interface BulkPricingTier {
  minQty: number;
  maxQty: number | null;
  unitPrice: number;
}

export interface ProductPricing {
  currency: string;
  basePrice: number;
  discountedPrice: number;
  discountPercentage: number;
  taxRate: number;
  taxInclusive: boolean;
  bulkPricingTiers: BulkPricingTier[];
}

export interface WarehouseStock {
  warehouseId: number;
  location: string;
  stock: number;
}

export type InventoryStatus = 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK' | 'BACKORDER';

export interface ProductInventory {
  status: InventoryStatus;
  totalAvailable: number;
  lowStockThreshold: number;
  maxOrderQuantity: number;
  minOrderQuantity: number;
  backorderAllowed: boolean;
  restockDate: string | null;
  warehouses: WarehouseStock[];
}

export interface VariantColor {
  name: string;
  hex: string;
}

export interface VariantAttributes {
  color?: VariantColor;
  ram?: string;
  storage?: string;
  [key: string]: VariantColor | string | undefined;
}

export interface ProductVariant {
  variantId: number;
  sku: string;
  attributes: VariantAttributes;
  priceModifier: number;
  stock: number;
  isDefault: boolean;
  images: string[];
}

export interface CustomizableChoice {
  choiceId: number;
  value: string;
  label: string;
  additionalPrice: number;
}

export interface BaseCustomizableOption {
  optionId: number;
  label: string;
  required: boolean;
  additionalPrice?: number;
  maxLength?: number;
}

export interface SelectCustomizableOption extends BaseCustomizableOption {
  type: 'SELECT';
  choices: CustomizableChoice[];
}

export interface TextCustomizableOption extends BaseCustomizableOption {
  type: 'TEXT';
  maxLength: number;
  additionalPrice: number;
}

export type CustomizableOption = SelectCustomizableOption | TextCustomizableOption;

export interface DeliveryEstimate {
  min: number;
  max: number;
}

export interface ProductDimensions {
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  weightKg: number;
}

export interface ProductShipping {
  isPhysical: boolean;
  freeShippingEligible: boolean;
  shippingCost: number;
  estimatedDeliveryDays: DeliveryEstimate;
  dimensions: ProductDimensions;
  hazardousMaterial: boolean;
  hazardType: string | null;
}

export type PromotionType = 'FREE_GIFT' | 'DISCOUNT' | 'BOGO' | 'COUPON';

export interface ProductPromotion {
  promoId: number;
  type: PromotionType;
  title: string;
  giftProductId?: number;
  minCartSubtotal?: number;
}

export interface RatingDistribution {
  1: number;
  2: number;
  3: number;
  4: number;
  5: number;
}

export interface ProductRatings {
  average: number;
  totalReviews: number;
  distribution: RatingDistribution;
}

export type MediaType = 'IMAGE' | 'VIDEO';

export interface ProductMediaItem {
  mediaId: number;
  url: string;
  alt: string;
  type: MediaType;
}

export interface ProductMedia {
  thumbnail: string;
  gallery: ProductMediaItem[];
}

export interface ProductSpecification {
  specId: number;
  group: string;
  key: string;
  value: string;
}

export interface ReturnPolicy {
  returnable: boolean;
  returnWindowDays: number;
  restockingFeePercentage: number;
}

export interface ProductMetadata {
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}

export interface Product {
  id: number;
  sku: string;
  slug?: string;
  name: string;
  brand: string;
  description?: string;
  category?: ProductCategory;
  tags?: string[];
  pricing: ProductPricing;
  inventory?: ProductInventory;
  hasVariants?: boolean;
  variantAttributes?: string[];
  variants?: ProductVariant[];
  customizableOptions?: CustomizableOption[];
  shipping?: ProductShipping;
  promotions?: ProductPromotion[];
  ratings?: ProductRatings;
  media?: ProductMedia;
  specifications?: ProductSpecification[];
  returnPolicy?: ReturnPolicy;
  metadata?: ProductMetadata;
  qty: number;
}

export type ProductModel = Product;

