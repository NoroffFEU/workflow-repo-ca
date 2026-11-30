import { describe, it, expect, beforeEach } from "vitest";
import { clearStorage, getUsername, saveUser } from "../../js/utils/storage.js";

beforeEach(() => {
  clearStorage();
});

describe("getUsername", () => {
  it("Returns the name from the user object in storage", () => {
    saveUser({ data: { name: "John Doe" } });
    expect(getUsername()).toBe("John Doe");
  });

  it("Returns null when no user exists in storage ", () => {
    expect(getUsername()).toBe(null);
  });
});
