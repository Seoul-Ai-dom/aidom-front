import { api } from "../../../api/client";

import type { ExchangeRequest, AuthResponse } from "../types/auth";

export const exchangeCode = async (data: ExchangeRequest) => {
  const response = await api.post<AuthResponse>("/api/v1/auth/exchange", data);

  return response.data;
};
