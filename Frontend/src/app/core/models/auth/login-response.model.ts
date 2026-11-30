export interface LoginResponse {
  token: string;
  email: string;
  roles: string[];
  expiresAt: string;
}
