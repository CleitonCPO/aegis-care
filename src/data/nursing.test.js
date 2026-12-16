import { expect, test } from "bun:test";
import { careSteps, founderCredentials, nursingQuoteUrl, serviceRegions } from "./nursing";

test("nursing quotes use the approved direct WhatsApp number", () => {
 const url = new URL(nursingQuoteUrl);
 expect(url.origin).toBe("https://wa.me");
 expect(url.pathname).toBe("/5511920067183");
});
test("service coverage includes the three areas confirmed by Cleiton", () => {
 expect(serviceRegions).toEqual(["São Paulo capital", "ABC", "Grande São Paulo"]);
});
test("the first evaluation defines the individual visit and dressing plan", () => {
 expect(careSteps[1].text).toBe("Na primeira avaliação, definimos a frequência dos curativos, as visitas e as orientações necessárias.");
});
test("founder credentials include the confirmed postgraduate qualification", () => {
 expect(founderCredentials).toEqual(["Enfermeiro", "Especialista em Gerontologia", "Pós-graduado em Feridas e Curativos"]);
});
