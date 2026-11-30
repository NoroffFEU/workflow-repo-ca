import { describe, expect, it } from "vitest";
import { isActivePath } from "../../js/utils/userInterface.js";

describe("isActivePath", () => {
  it("Returns true when current path matches href exactly", () => {
    expect(isActivePath("/login/index.html", "/login/index.html")).toBe(true);
  });

  it('Returns true for root path ("/") when path is "/" or "/index.html"', () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/", "/index.html")).toBe(true);
  });

  it("Returns true when current path includes the href", () => {
    expect(isActivePath("/login", "/login/index.html")).toBe(true);
  });

  it("Returns false when paths don't match", () => {
    expect(isActivePath("/", "/login")).toBe(false);
  });
});
