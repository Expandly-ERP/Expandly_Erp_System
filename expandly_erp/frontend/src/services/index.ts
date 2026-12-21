import type { SessionService } from "./contracts/session";
import { frappeSessionService } from "./frappe/session";
import { mockSessionService } from "./mock/session";

export interface Services {
  session: SessionService;
}

const mock: Services = { session: mockSessionService };
const frappe: Services = { session: frappeSessionService };

/** The only place that decides mock vs real. Components never import adapters directly. */
export const services: Services =
  import.meta.env.VITE_DATA_SOURCE === "mock" ? mock : frappe;
