export interface SaleItemModel {
  id: number;
  productId: number;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
}

export interface SaleModel {
  id: number;
  number: string;
  date: Date | string;
  customer: string;
  branch: string;
  totalAmount: number;
  isCancelled: boolean;
  items: SaleItemModel[];
}

export interface CreateSaleItemModel {
  productId: number;
  quantity: number;
  unitPrice: number;
}

export interface CreateSaleModel {
  number?: string;
  date?: Date | string;
  customer?: string;
  branch?: string;
  items: CreateSaleItemModel[];
}

export interface UpdateSaleModel {
  number?: string;
  date?: Date | string;
  customer?: string;
  branch?: string;
}
