import { expect, test } from "bun:test";
import { getStoredRegion, setStoredRegion } from "./region";

test("legacy Minas Gerais selection cannot change the São Paulo contact", () => {
  const previous = globalThis.window;
  globalThis.window = { dispatchEvent: () => true };
  try {
    setStoredRegion("MG");
    expect(getStoredRegion()).toBe("SP");
  } finally {
    globalThis.window = previous;
  }
});