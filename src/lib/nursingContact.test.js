import { expect, test } from "bun:test";
import { nursingContactUrl } from "./nursingContact";
test("contact form prepares the chosen location and need for the direct WhatsApp conversation", () => {
 const url = new URL(nursingContactUrl({name:" Ana ",city:"Santo André, Centro",location:"No hospital",need:"Feridas cirúrgicas",message:"Preciso de orientação"}));
 expect(url.pathname).toBe("/5511920067183");
 expect(url.searchParams.get("text")).toBe("Olá, Aegis Care! Gostaria de solicitar atendimento.\nNome: Ana\nCidade e bairro: Santo André, Centro\nLocal do atendimento: No hospital\nNecessidade: Feridas cirúrgicas\nMensagem: Preciso de orientação");
});
