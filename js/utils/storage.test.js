import { expect, describe, it, beforeEach } from "vitest";
import { saveUser, getUsername } from "./storage";

describe("Storage functions", () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  describe("getUsername", () => {
    it("Returns the name from the user object in storage", () => {
      saveUser({ data: { name: "Anette" } });
      const username = getUsername();
      expect(username).toBe("Anette");
    });

    // Will return null because beforeEach gives us a fresh empty storage
    it("Returns null when no user exists in storage", () => {
      const username = getUsername();
      expect(username).toBeNull();
    });
  });
});
