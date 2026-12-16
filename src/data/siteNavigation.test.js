import { expect, test } from "bun:test";
import { siteLinks } from "./siteNavigation";
test("each requested page has its own destination rather than a homepage section",()=>{
 expect(siteLinks.map(([path])=>path)).toEqual(["/","/quem-somos","/diferenciais","/blog","/faq","/contato"]);
});
