import { z } from "zod";

/** Response of expandly_erp.api.expandly_core.whoami */
export const sessionSchema = z.object({
  user: z.string(),
  app: z.string(),
});
export type Session = z.infer<typeof sessionSchema>;

export interface SessionService {
  getSession(): Promise<Session>;
}
