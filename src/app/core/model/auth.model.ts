export interface IAuthLogin {
  email: string;
  password: string;
}

export interface IAuthLoginRes {
  jwt: string;
}

export interface IJwt {
  _id: string;
  name: string;
  role: string;
  iat: number;
  exp: number;
}

export interface IAuthSignUp {
  name: string;
  email: string;
  password: string;
}
