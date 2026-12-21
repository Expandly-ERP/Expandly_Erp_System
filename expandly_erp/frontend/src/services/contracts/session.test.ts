import { describe, expect, it } from "vitest";
import { sessionSchema } from "./session";

describe("sessionSchema", () => {
  it("accepts the whoami response", () => {
    expect(
      sessionSchema.parse({ user: "Guest", app: "expandly_erp" }).user,
    ).toBe("Guest");
  });

  it("rejects a response without user", () => {
    expect(() => sessionSchema.parse({ app: "expandly_erp" })).toThrow();
  });
});
