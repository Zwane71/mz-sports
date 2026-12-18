
export type UserRole =
  | 'FAN'
  | 'CAMERAMAN'
  | 'ADMIN';

export interface User {
  id: number;
  username: string;
  email: string;
  first_name?: string;
  last_name?: string;
  role: UserRole;
  profile_image?: string;
}
