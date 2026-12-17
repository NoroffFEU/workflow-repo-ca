import { isActivePath } from "./userInterface.js";
import { test, describe, expect } from "vitest";

describe("The isActivePath function", () => {
  test("Returns true when current path and href match exactly", () => {
    const result = isActivePath("/", "/");
    expect(result).toBe(true);
  });

  test("Returns true for root path `/` when path is `/index.html`", () => {
    const result = isActivePath("/", "/index.html");
    expect(result).toBe(true);
  });

  test("Returns true when current path includes the href", () => {
    const result = isActivePath("register", "/register");
    expect(result).toBe(true);
  });

  test("Returns false when paths dont match", () => {
    const result = isActivePath("/register", "/");
    expect(result).toBe(false);
  });
});
