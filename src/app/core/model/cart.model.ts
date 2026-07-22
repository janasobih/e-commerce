export interface ICart {
  _id: string;
  quantity: number;
  subtotal: number;
  product: { _id: string; name: string; img: string; price: number; slug: string };
}

export interface ICartRes {
  items: ICart[];
  cartCount: number;
  totalPrice: number;
}
