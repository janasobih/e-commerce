export interface IProduct {
  _id?: string;
  name: string;
  slug: string;
  img: string;
  desc?: string;
  price: number;
  stock: number;
  category: {
    _id: string;
    name: string;
    slug: string;
  };

  subcategory: {
    _id: string;
    name: string;
    slug: string;
  };
  isActive: boolean;
  isDeleted: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
}

export interface IProductListRes {
  message: string;
  product: IProduct[];
}

export interface IProductRes {
  message: string;
  product: IProduct;
}
