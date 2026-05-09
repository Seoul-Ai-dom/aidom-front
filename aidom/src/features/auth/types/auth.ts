export interface ExchangeRequest {
  code: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
  userStatus: "ONBOARDING" | "ACTIVE";
}
