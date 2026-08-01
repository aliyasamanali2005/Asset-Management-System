export type UserRole = "admin" | "technician" | "employee";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}