import type { SessionService } from "../contracts/session";
import { delay } from "./delay";

export const mockSessionService: SessionService = {
  async getSession() {
    await delay();
    return { user: "demo@expandly.test", app: "expandly_erp" };
  },
};
