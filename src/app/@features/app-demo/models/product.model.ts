export interface Product {
  id: number;
  name: string;
  category: string;
  description?: string;
  unitPrice: number;
  currency?: string;
  discountPercent?: number;
  totalPrice?: number;
  stockQty: number;
  qty: number;
  color?: string;
  size?: string;
  imageUrls?: string[];
};