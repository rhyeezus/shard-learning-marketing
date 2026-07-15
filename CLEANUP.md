# Cleanup checklist — /main-lab (do at the end)

Temporary/orphaned artifacts to remove once the page work is finalised.

## Remove
- [ ] **Temp preview route** — delete `app/s2test/page.tsx` (and the empty `app/s2test/` dir). Only used to preview section 2 in isolation.
- [ ] **Old hero video** — delete unused `public/video/hero-lava-comp1.mp4`, `hero-lava-comp1.webm`, `hero-lava-comp1-alpha.mp4` (replaced by `hero-1.*`). Confirm nothing else references them first.
- [ ] **Unused branch videos** — audit `public/video/characters/*.mov`, `public/video/gems/*` (added by the merged `feat/section-videos-and-bento` branch). Remove any not referenced by the shipping page.
- [ ] **This file** — delete `CLEANUP.md` when done.

## Decide
- [ ] **Old `/main` route + `components/main/` tree** — the pre-`main-lab` copy. If `main-lab` is the keeper, remove the old `/main` route and `components/main/*` (incl. orphaned `LiveDashboard.tsx`, `AtmosphereShader.tsx`).

## Content TODOs (not cleanup — track separately)
- [ ] Section 2 beat copy is placeholder (marked LOCKED-FOR-BUILD).
- [ ] Section 2 product-screenshot slots use the `<Shot>` placeholder — swap in real captures via each beat's `shot:` field.
