import { expect, test } from "bun:test";
import { nursingQuoteUrl } from "./nursing";

test("nursing quotes use the approved direct WhatsApp number", () => {
 const url = new URL(nursingQuoteUrl);
 expect(url.origin).toBe("https://wa.me");
 expect(url.pathname).toBe("/5511920067183");
});
