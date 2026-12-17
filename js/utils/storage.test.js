import { getUsername, saveUser } from "./storage.js";
import { expect, describe, test, beforeEach } from "vitest";

describe("The storage functions (mostly getUserName)", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("saveUser saves username and getUserName returns saved username", () => {
    const user = {
      data: {
        name: "New User",
      },
    };
    const userName = user.data.name;
    saveUser(user);
    const result = getUsername();
    expect(result).toEqual(userName);
  });

  test("getUserName returns null when no user exists", () => {
    const result = getUsername();
    expect(result).toEqual(null);
  });
});
