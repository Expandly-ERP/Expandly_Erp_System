/** Simulates network latency in mock services (instant in tests). */
export const delay = (ms = import.meta.env.MODE === "test" ? 0 : 300) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));
