# Landing Page Review & To-Do

A consolidated review of the Shard Learning marketing homepage (the `/` lava
landing page, source: `components/main-lab/`), captured from marketing, design,
and teacher/educator perspectives. Use the checklist to address items over time.

> Status: none actioned yet — this is a backlog to work through post-launch.
> Related: [`CLEANUP.md`](CLEANUP.md) tracks code/route cleanup (experimental
> routes, orphaned trees) separately from the content/design items here.

---

## Priority triage

**P1 — fix before wider promotion (credibility / correctness)**
- [ ] Dead footer legal links (`Privacy Policy`, `Terms of Use` both point to `#`)
- [ ] Year 5–6 vs Year 7–8 inconsistency (hero promises both; curriculum grid only shows Year 7–8)
- [ ] Product screenshots illegible at current size

**P2 — high-value additions**
- [ ] Social proof (pilot-school count / testimonials / press)
- [ ] FAQ section (cost, timeline, devices, training/support)
- [ ] Sample lesson / walkthrough video / interactive demo
- [ ] Address the differentiation objection (early finishers / falling behind)
- [ ] Clarify what "Observe" actually surfaces
- [ ] Persistent nav jump links (Curriculum / Team / Contact)
- [ ] Footer contact details (email / phone / address)

**P3 — polish / conversion**
- [ ] Pilot urgency or scarcity (cohort size / deadline)
- [ ] Rework the generic "mission" statement
- [ ] Break up the long single-column scroll rhythm (stat block / comparison / demo)
- [ ] Onboarding & hardware-requirement details

---

## Detailed checklist

### Marketing
- [ ] **Fix dead legal links.** Footer `Privacy Policy` and `Terms of Use` both link to `#`. For a product whose pitch leans on data-safety and trust, shipping non-functional legal links undercuts the message. (`components/main-lab/WorldPage.tsx`, footer)
- [ ] **Add social proof.** No pilot-school count, testimonials, or press mentions anywhere on the page.
- [ ] **Add an FAQ** handling likely objections: cost, timeline, device requirements, training/support.
- [ ] **Add pilot urgency/scarcity** (e.g. cohort size or deadline) to nudge fence-sitters.
- [ ] **Rework the mission statement.** "Quality education should be accessible, interactive, and curriculum-aligned" reads as generic boilerplate and adds no new information beyond what's said more specifically elsewhere.

**Working well (keep):** sharp, specific positioning (interactive DigiTech platform, Years 5–8, ACARA); the authority section (Bruce Fuda as an actual curriculum author) is the strongest asset and hard to replicate; "safe anonymous student access, no student data required" is well-placed trust copy; single consistent "Join the pilot" CTA with a low-friction, no-account form is good funnel design.

### Design
- [ ] **Fix Year 5–6 vs Year 7–8 inconsistency.** Hero says "two complete year-level programs, Year 5–6 and Year 7–8," but the curriculum grid is titled "The complete curriculum, Year 7–8" and shows only four Year 7/8 strand cards — no Year 5–6 equivalent. A Year 5–6 teacher has no concrete evidence their level is covered. (hero: `components/main-lab/HeroBubbleSequence.tsx`; grid: `WorldPage.tsx` curriculum section)
- [ ] **Make product screenshots legible.** Dashboard / curriculum-browser / lesson-view shots are good proof but rendered too small — in-app text is near-illegible. Enlarge, add a lightbox/zoom, or overlay callout labels so they communicate rather than just imply "a real product exists." (`components/main-lab/PedagogyExplainer.tsx` `Shot`)
- [ ] **Break the scroll monotony.** ~9 screen-heights of alternating single-column text/image rows becomes repetitive by mid-page. Add a layout break — stat block, comparison table, or full-width demo video.
- [ ] **Enrich the nav.** Currently logo + two buttons only. On a page this long, add persistent jump links to Curriculum / Team / Contact. (`components/main-lab/Nav.tsx`)
- [ ] **Enrich the footer.** No contact email/phone/address — adds legitimacy for a school sale. (`WorldPage.tsx` footer)
- [ ] *(Related, from session)* The `curriculum-browser` screenshot is a weak fit for the "Collaborative by design" beat — swap for a real collaboration/shared-activity shot when available.

**Working well (keep):** cohesive dark navy/purple field with a single consistent orange accent directing the eye; clean, scannable type hierarchy; the "Pedagogy-first" scroll-driven section adds welcome motion.

### Teacher / educator
- [ ] **Add a try-before-pilot path.** No sample lesson, walkthrough video, or interactive demo. Teachers evaluating classroom tools want to see/try a lesson end-to-end before "joining a pilot."
- [ ] **Explain "Observe."** Clarify what it surfaces: standards-based tracking? exportable data for report cards? just a progress bar?
- [ ] **Address differentiation.** The natural objection to "whole-class, synchronous, teacher-paced": what happens to the student who finishes early, or the one falling behind, if the class must move together? Not addressed anywhere, and likely one of the first questions an experienced teacher asks.
- [ ] **Add onboarding & hardware details.** No mention of training/onboarding support or device requirements.

**Working well (keep):** this is the page's strongest lens. Differentiation language reflects real classroom pain ("not thirty students drifting through separate self-paced tabs," "the lesson follows your teaching, not an algorithm"). Citing real ACARA codes (e.g. `AC9TDI8K01`) is meaningful to teachers who must justify tool adoption against curriculum mapping. Plan / Teach / Observe maps cleanly onto a familiar plan-to-formative-assessment workflow.

---

## Full review (verbatim, for reference)

### Marketing perspective
The positioning is sharp and specific: "the interactive platform for teaching Digital Technologies" for Years 5–8 under the Australian Curriculum. Niching down this tightly is smart for a B2G/B2B education sale — it signals immediate relevance to the exact buyer (a DigiTech-teaching Australian classroom teacher or curriculum coordinator) rather than trying to be all things to all teachers. The strongest marketing asset on the page is the authority section: naming Bruce Fuda as an actual author of the Australian Curriculum, alongside credentialed co-founders, gives the pitch a level of credibility that's very hard for competitors to replicate and directly defuses the "why should I trust this content" objection before it's asked.

The "safe anonymous student access, no student data required" callout is well-placed trust copy, addressing a real and current anxiety schools have around ed-tech and student privacy compliance. The single consistent CTA ("Join the pilot") repeated at the top and bottom, with a low-friction form (name, email, school, message, no account creation), is good funnel design.

A few gaps stand out. The footer's Privacy Policy and Terms of Use links both point to "#" — dead placeholders. For a product whose pitch leans on data-safety and trustworthiness, shipping with non-functional legal links undercuts that message and is worth fixing before wider promotion. There's also no social proof (no pilot-school count, no testimonials, no press mentions), no FAQ section handling likely objections (cost, timeline, device requirements, training/support), and no urgency or scarcity around the pilot itself (e.g., cohort size or deadline), which could otherwise nudge fence-sitters. The closing "mission" statement ("Quality education should be accessible, interactive, and curriculum-aligned") reads as generic boilerplate that doesn't add new information beyond what's already been said more specifically elsewhere on the page.

### Design perspective
Visually the site is cohesive: a dark navy/purple field with a single orange accent used consistently for CTAs, tags, and emphasis keywords, which keeps the eye directed toward action items. Typography hierarchy is clean and scannable. The scroll-driven storytelling in the "Pedagogy-first" section, where an illustration stays in place while supporting text blocks cycle beside it, is a nice touch that adds some motion/interest to what is otherwise a long, single-column, alternating text/image layout repeated many times over roughly nine screen-heights of scrolling — by the middle of the page the rhythm becomes a bit monotonous and could benefit from a layout break (a stat block, a comparison table, or a full-width demo video, for instance).

The actual product screenshots (dashboard, curriculum browser, lesson view) are a good inclusion since they provide concrete proof rather than just illustrations, but they're rendered quite small and the in-app text is close to illegible at that size — worth either enlarging, adding a lightbox/zoom, or overlaying callout labels so the screenshots actually communicate what's being shown rather than just implying "there is a real product."

One inconsistency: the copy promises "two complete year-level programs, Year 5–6 and Year 7–8," but the detailed curriculum grid further down is titled "The complete curriculum, Year 7–8" and only shows four Year 7/8 strand cards — there's no equivalent Year 5–6 grid. A Year 5–6 teacher landing on this page would have no concrete evidence their level is covered, which slightly undercuts the credibility built elsewhere. The header nav is also very sparse (logo plus two buttons only), and while the "Join the pilot" and "See the platform" buttons do jump to in-page anchors, there's no persistent way to jump to Curriculum, Team, or Contact directly on a page this long. The footer is minimal too — no contact email/phone/address, which for a service selling into schools would help with legitimacy.

### Teacher/educator perspective
This is where the page is strongest. The language used to differentiate the product from other "interactive" tools — "not thirty students drifting through separate self-paced tabs," "the lesson follows your teaching, not an algorithm" — reflects a genuine understanding of real classroom management pain points, not just generic ed-tech marketing speak. Citing actual ACARA content-description codes (e.g., AC9TDI8K01) is a small but meaningful detail: teachers who have to justify tool adoption against curriculum-mapping and reporting requirements will recognize and value that specificity immediately. The Plan / Teach / Observe framing also maps cleanly onto a familiar lesson-planning-to-formative-assessment workflow without being overly jargon-laden.

What's missing for a teacher trying to evaluate this seriously: there's no sample lesson, walkthrough video, or interactive demo they can try before committing to "joining a pilot" — teachers evaluating new classroom tools generally want to see or try an actual lesson end-to-end. There's also no detail on what "Observe" actually surfaces (is it standards-based tracking? exportable data for report cards? just a progress bar?), no mention of training/onboarding support or hardware requirements, and no discussion of differentiation — a natural teacher objection to a strictly "whole-class, synchronous, teacher-paced" model is "what happens to the student who finishes early, or the one who's falling behind, if the whole class must move together?" That question isn't addressed anywhere on the page, and it's likely one of the first things an experienced teacher would ask.
