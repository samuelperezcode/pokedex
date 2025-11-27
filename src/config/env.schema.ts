import z, { object, string, url, coerce } from 'zod';

export const envSchema = object({
  PORT: coerce.number().default(3000),
  DATABASE_URL: string(),
  SEED_URL: url(),
});
export type Env = z.infer<typeof envSchema>;
