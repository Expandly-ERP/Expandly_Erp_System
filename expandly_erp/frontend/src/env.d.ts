interface ImportMetaEnv {
  /** "mock" = in-memory mock services (no Frappe needed). Anything else = real Frappe API. */
  readonly VITE_DATA_SOURCE?: "mock" | "frappe";
}
