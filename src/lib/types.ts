export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageId: string;
  businessId: string;
}

export interface Business {
  id: string;
  name: string;
  description: string;
  imageId: string;
}

export interface CartItem extends Product {
  quantity: number;
}
