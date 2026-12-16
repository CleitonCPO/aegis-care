Use `src/pages/Index.tsx` as the single shared homepage for both SP and MG; redirect the old BH path to `/` while the region selection changes contact routing, not homepage content, to avoid divergent experiences.
Keep a dedicated `/diferenciais` page for the homepage's differentiation CTA so the preview remains concise while the destination explains the commitments.
Use the shared ScrollReveal element-level IntersectionObserver for homepage, About and Founder page CSS opacity/transform entrances, independent of lazy section preloading, so entrances occur during scrolling; honor reduced motion and leave hero photos visible. Use Embla Autoplay for testimonials, pausing outside the viewport, on hidden tabs and on interaction to keep mobile motion inexpensive and accessible.
Serve responsive WebP derivatives of the original homepage photographs with JPEG fallbacks; keep the primary photo immediately visible and reserve space for deferred sections to reduce transfer and scroll shifts.
Route homepage anchor navigation through URL hashes, render deferred homepage sections for anchor visits, and wait for their suspense content before scrolling with a fixed-header offset so contact and menu links work across routes.
Keep the Founder page ProfilePage and Person JSON-LD linked to the existing sitewide founder and organization identifiers; let each route own its canonical through Helmet to avoid conflicting homepage canonicals.
Use the service overview catalog for the Services hub and its structured data, grouping all existing detail-page links without changing the detail routes; this keeps the confirmed offering and discoverability aligned.
Load the Academy homepage band as a deferred section inside the shared scroll-reveal wrapper, using its own semantic palette and external course link to keep the brand distinct without affecting contact routing.
Academy photo movement is a one-shot CSS transform triggered by the shared scroll reveal, with responsive WebP sources and reduced-motion fallback to avoid extra observers and continuous mobile animation.
Point canonical, og:url, sitemap, robots and structured-data URLs at the site's own public origin (currently https://aegiscare.com.br), never at the project preview host, so search engines attribute content to the real domain.
Do not mount a region gate; preserve service-specific WhatsApp links and normalize legacy region selections to the active contact, so visitors access the page immediately.
Keep one sitewide LocalBusiness JSON-LD identity linked to the founder and caregiver service so metadata does not publish conflicting business facts.

The nursing website uses dedicated Home, About, Differences, Blog, FAQ and Contact routes plus privacy; keep homepage previews concise and route institutional navigation to real pages to avoid a long single-page experience. Redirect retired caregiver routes to Home and unknown blog articles to the Blog index.
Keep the nursing service catalog, FAQ answers and quote URL in one shared data module; generate static FAQ and service JSON-LD from that data so search descriptions match visible content.
Use NursingShared for page layout, quote buttons, founder preview and FAQ rendering, and siteNavigation for menu destinations so route labels and repeated care facts stay consistent.
Contact forms prepare a WhatsApp message locally, require consent and never store clinical input or send form values to analytics; the visitor confirms sending in WhatsApp to retain control of disclosure.
Use nursingArticles as the educational blog catalog and cite public health guidance; keep articles informational rather than individual treatment instructions.

Use the quiet editorial nursing identity in global CSS and NursingShared for all active routes; share typography, concise page introductions and contact controls so pages remain cohesive.
Use NursingPhoto in NursingShared for institutional photographs with reserved aspect ratios and CSS zoom tied to the shared scroll reveal; this keeps image motion lightweight and reduced-motion safe.
Reuse the existing testimonial carousel for nursing pages with historical context and relevant excerpts; never imply past caregiver feedback specifically reviews wound treatment.
