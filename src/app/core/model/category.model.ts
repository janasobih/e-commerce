export interface ICategory {
  _id: string;
  name: string;
  slug: string;
  img: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface ICategoryRes {
  message: string;
  category: ICategory[];
}
