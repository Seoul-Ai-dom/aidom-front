import { api } from "../../../api/client";

import type { OnboardingRequest } from "../types/onboarding";

export const completeOnboarding = async (data: OnboardingRequest) => {
  const response = await api.post("/api/v1/users/me/onboarding", data);

  return response.data;
};
