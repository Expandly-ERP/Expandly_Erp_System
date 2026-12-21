import { api } from "../../lib/api";
import { sessionSchema, type SessionService } from "../contracts/session";

export const frappeSessionService: SessionService = {
  async getSession() {
    // Validate the server response against the contract (catches drift early).
    return sessionSchema.parse(
      await api("expandly_erp.api.expandly_core.whoami"),
    );
  },
};
