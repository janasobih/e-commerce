export interface ISubCategory {
  _id: string;
  name: string;
  slug: string;
  img: string;

  category: {
    _id: string;
    name: string;
    slug: string;
  };
  isActive: boolean;
  isDeleted: boolean;
}

export interface ISubCategoryRes {
  message: string;
  subCategory: ISubCategory[];
}
