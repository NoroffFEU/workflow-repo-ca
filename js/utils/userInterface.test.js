import { describe, test, expect } from "vitest";
import { isActivePath } from "./userInterface.js";

describe("isActivePath", () => {
  test("Returns true when current path matches href exactly", () => {
    expect(isActivePath("/index", "/index")).toBe(true);
  });

  test('Returns true for root path ("/") when path is "/" or "/index.html"', () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/", "/index.html")).toBe(true);
  });

  test("Returns true when current path includes the href", () => {
    const href = "/venue";
    const currentPath = "/venue/";
    const result = isActivePath(href, currentPath);
    expect(result).toBe(true);
  });

  test("Returns false when paths don't match", () => {
    const href = "/login";
    const currentPath = "/register";
    const result = isActivePath(href, currentPath);
    expect(result).toBe(false);
  });
});
