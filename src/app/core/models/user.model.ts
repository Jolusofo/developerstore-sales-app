export interface UserModel {
  id: number;
  username: string;
  email: string;
  role: string;
  status: string;
}

export interface UsersResultModel {
  data: UserModel[];
  totalItems: number;
  currentPage: number;
  totalPages: number;
}

export interface CreateUserModel {
  username: string;
  email: string;
  role: string;
  status: string;
  password?: string;
}

export interface UpdateUserModel {
  username: string;
  email: string;
  role: string;
  status: string;
  password?: string;
}
