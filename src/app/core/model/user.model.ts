export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export interface IUserRes {
  message: string;
  user: IUser;
}

export interface IUserListRes {
  message: string;
  user: IUser[];
}
