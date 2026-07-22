export interface IOrder {
  _id?: string;

  user?: {
    _id: string;
    name: string;
    email: string;
  };

  items: {
    product: {
      _id: string;
      name: string;
      img: string;
      price: number;
    };

    quantity: number;
    price: number;
  }[];

  shippingAddress: {
    fullName: string;
    phone: string;
    country: string;
    city: string;
    street: string;
  };

  totalPrice: number;

  status?: string;

  createdAt?: string;
}

export interface IOrderListRes {
  message: string;
  orders: IOrder[];
}

export interface IOrderRes {
  message: string;
  order: IOrder;
}
