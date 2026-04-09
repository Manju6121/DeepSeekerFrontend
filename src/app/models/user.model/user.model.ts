export interface User {
  id: number;
  name: string;
  email: string;
  place: string;
  privilege: string;
  isActive: boolean;
}

export interface UserCreateUpdate {
  name: string;
  email: string;
  password: string;
  place: string;
  privilege: string;
  isActive: boolean;
}