export interface ProductColor {
  name: string;
  image: string;
  colorCode?: string;
}

export interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  images?: string[];
  category: string;
  hasColors?: boolean;
  colors?: ProductColor[];
}

