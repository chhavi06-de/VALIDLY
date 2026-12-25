import { api } from "@/lib/api";
import type { ConsumerProfile } from "@/types";

export const consumersApi = {
  getMine: () => api.get<ConsumerProfile>("/consumers/profile"),
  updateMine: (interests: string[]) => api.put<ConsumerProfile>("/consumers/profile", { interests }),
};