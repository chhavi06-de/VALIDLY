import { z } from 'zod';

export const saveProfileSchema = z.object({
  body: z.object({
    businessName: z.string().trim().min(2).max(120),
    category: z.string().trim().min(2).max(60),
    description: z.string().trim().max(1000),
    website: z
      .union([z.string().trim().url(), z.literal('')])
      .transform((v) => v || null),
  }),
});