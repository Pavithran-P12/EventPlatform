# p12Vizha – Project Log & Handoff

> **Read this first in a new chat.** It records everything decided, built and troubleshot in the Nov 2026 session (Startup Buildathon submission + "unslop" redesign), so work can resume without losing context.
> Companion files: `docs/setup.md` (environment/Supabase setup) and `docs/startup-buildathon-2026-submission.md` (every answer submitted to the Buildathon).

**Last updated:** 28 Nov 2026
**Owner:** Pavithran M (solo founder) · https://www.linkedin.com/in/pavithranm/
**Repo:** `Pavithran-P12/EventPlatform` (public) · local: `C:\Users\pavi1\OneDrive\Documents\GitHub\EventPlatform`
**Live:** https://p12vizha.vercel.app (Vercel, deploys from the default branch)

---

## 1. Current status (where we left off)

| Item | Status |
|---|---|
| Startup Buildathon India 2026 – Idea submission | ✅ Submitted 15 Nov 2026 (both form modules + 8-page PDF deck) |
| "Unslop" redesign – home page | ✅ Built, tested, in patch |
| "Unslop" redesign – rest of app | ✅ Built, tested, in patch |
| Redesign live on p12vizha.vercel.app | ⏳ **Not yet.** Patch must be applied + pushed (see §5) |
| Claude push access to GitHub | ❌ Refused – Claude GitHub App not installed for this repo |

**Immediate next step:** in the repo folder run

```powershell
git pull
git am p12vizha-unslop-full.patch
git push
```

then delete `p12vizha-unslop-full.patch` from the folder (do not commit it), check the Vercel preview, especially the **dashboard** (it could not be previewed – needs a real login + Supabase data).

**Edit count this session:** 2 commits · 30 files changed · +649 / −520 lines.

---

## 2. Product context

- **p12Vizha** (formerly EventPlatform) – event registration & payments platform for grassroots organisers (college symposiums, sports tournaments, workshops, community events, conferences, alumni meets).
- v1 built at the **Meta Global AI Developer Hackathon** (Cerebral Valley) using Meta's Muse Wonder model. Logo = Thoranam (mango-leaf festoon), brand green `#1F7A4C`.
- Stack: **Next.js 16 (App Router) + React 19 + Tailwind v4 + Supabase**, PayPal checkout for paid events (Phase 4), Vitest tests, deployed on Vercel.
- Origin story / proof: built on real client work for **ThirdSpace by Losh** (Chennai) – badminton tournament live-scoring site (Oct 2026) → full event website at thirdspacebylosh.in (registrations, payment-screenshot approval, WhatsApp confirmations, door scanner) → reusable template → p12Vizha generalises it.
- **Phase II plan:** AI tournament engine (brackets/fixtures for any competition, auto re-planning).

---

## 3. Startup Buildathon India 2026 (Hack2skill)

Full answers are in `docs/startup-buildathon-2026-submission.md`. Key decisions to stay consistent with if selected:

- **Entered as:** solo founder, idea-stage, **SaaS** vertical, **Open Innovation** challenge, stage **MVP**.
- **Pitch:** rebuild p12Vizha on Google's stack and add the AI tournament engine.
- **Google stack promised:** Firebase Hosting, Firebase Auth (Google + phone OTP), Cloud Firestore (realtime), Cloud Run in `asia-south1`, Cloud Storage, Cloud Tasks/Pub/Sub, Secret Manager, Cloud Build, Cloud Monitoring; Gemini API → Vertex AI later.
- **AI promised:** Gemini API (Flash for event/form generation + assistant, Flash-Lite for notifications, Pro for scheduling), **Nano Banana** for posters; Tournament Agent using **Google Agent Skills**; built with **Google AI Studio** + **Google Antigravity**.
- **Business model:** freemium + small per-registration platform fee, Pro plan for AI tournament tools, sponsorships later.
- **Market:** India first (South India Tier-2/3), then Sri Lanka, Bangladesh, Nepal, UAE/Gulf.
- **Competitors named:** Townscript, KonfHub, BookMyShow/District, CricHeroes, Playo, and the Forms+WhatsApp+Excel status quo.
- **Deck:** 8-page PDF on the official template (guidelines slide removed): Overview · Problem · Solution · Architecture · Google AI Tools · Google AI Models · Roadmap & Impact · Thank you. Built by overlaying text on the template PDF (PyMuPDF + Inter font). A .pptx version also exists (template pages as background images + editable text boxes).
- **Also drafted:** "Tell us about a real problem you used AI to solve" answer, built around the ThirdSpace story (form chaos → website with approvals, WhatsApp confirmations, door scanner → reusable template → p12Vizha). Add real numbers (events/registrations/time saved) before using it.

---

## 4. "Unslop" redesign

### 4.1 Tool
- **unslop** skill by Damir Sokolovsky – https://github.com/heydamir/unslop (CC BY 4.0: free commercial use, **keep credit**; credit line is in the commit message).
- Method: audit AI tells → approved direction → nine passes (spacing, colour, icons, copy, type, layout, details, visuals, motion).

### 4.2 Approved direction
- **Product:** organisers take registrations and payments, publish schedules and check people in.
- **Character:** festive, orderly, warm.
- **World:** a South Indian *vizha* – thoranam over the doorway, marigold, printed entry passes, notice-board fixtures.
- **Signature:** the **entry-pass perforation** (dashed tear-line with notches) – on passes and event cards **only**.
- **Moment:** hero product preview built in code – organiser screen for sample event "Thendral 2027" + a marigold entry pass "Checked in 09:42". Sample data only.

### 4.3 Design tokens (in `app/globals.css`)
| Token | Value | Use |
|---|---|---|
| `--background` | `#F7F4EE` | warm paper page |
| `--card` | `#FDFBF7` | surfaces |
| `--muted` | `#EFE9DF` | raised/hover |
| `--foreground` | `#1F1B16` | text |
| `--secondary-foreground` | `#5E554A` | body copy |
| `--muted-foreground` | `#756C60` | meta text |
| `--border` | `#E4DDD1` | hairlines (`#D6CDBE` for inputs/hover) |
| `--primary` | `#1F7A4C` (hover `#19643E`) | **the one accent** = logo leaf green |
| `--accent` | `#E6EFE8` | soft green fills / success badges |
| `--marigold` | `#E8A317` | entry pass + pending/warning only |
| dark band | `#161513` / text `#EFE9DE` | home CTA section |
| `--ease` | `cubic-bezier(0.22,1,0.36,1)` | motion |

- **Type:** Instrument Sans (UI), **Instrument Serif** for large headlines only (home h1, CTA h2, Discover events h1, event detail h1), Geist Mono for figures/IDs. Weights 400/500 – no bold.
- **Icons:** existing line set, stroke 1.5, grey (`text-muted-foreground`). No tinted icon tiles.
- **Surfaces:** `border border-border bg-card`, no coloured shadows. Buttons `rounded-[10px]`/`rounded-lg`, `transition-colors duration-150`, no hover lift.
- **Helpers added:** `.ep-perforation` (signature), `.ep-rise` (one-time load fade, respects reduced motion).

### 4.4 What changed
- **Home (`app/page.tsx`)**: split hero (serif headline "Registrations, payments and check-in for every event you run" + `OrganiserPreview`), event-type chips folded into the subhead, filler stats "6+ / 4 / 1" **removed**, features as a hairline 4-column list, "DISCOVER" eyebrow removed, dark CTA band left-aligned.
- **New `components/organiser-preview.tsx`**: hero preview + entry pass (notches via CSS mask at y=152px, decorative 9×9 pass code – not scannable).
- **`components/event-card.tsx`**: entry-pass card (category + price → title/org → perforation → date/location/registered → status + "View details").
- **`components/site-header-view.tsx`**: one primary button; "Sign in" as text link; logo drop-shadow removed (`icons.tsx`).
- **Rest of app (22 files)**: events list, event detail (gradient banner → serif title + meta line), login (blobs removed), checkout return/cancel, dashboard overview/events/participants/forms/org/sidebar, nav progress bar (gradient → solid green), avatar/thumbnail gradients removed, uppercase table headers removed, stat icon tiles removed, all indigo/violet/slate → tokens.
- **Unchanged:** all features, data flow, routes, section order, name and logo. `gradientForKey` in `lib/db/helpers.ts` is now unused (safe to delete later).

### 4.5 Verification done
- `npx vitest run` → 36 passed, 4 skipped. `eslint` clean.
- `tsc` shows a pre-existing `LayoutProps` error (Next generated type; needs `next typegen` / a build) – not caused by the redesign.
- Visual QA at 1440px and 390px for home, events list, event detail, login. **Dashboard not visually checked.**

---

## 5. Troubleshooting log

| Problem | Cause | Fix |
|---|---|---|
| `git am`: *could not open 'p12vizha-unslop-full.patch'* | Patch only existed in the chat | Claude copied it into the repo root. Run `git pull` first; if `git am` conflicts → `git am --abort` and share the error |
| Claude can't push to GitHub | Claude GitHub App not installed / GitHub not linked with write access | Install https://github.com/apps/claude/installations/select_target for EventPlatform, or reconnect GitHub at https://claude.ai/customize/connectors?auth_start=github&auth_start_force=1 – or push yourself |
| Use the right patch | Two patches were made | Use **only** `p12vizha-unslop-full.patch` (includes the home-page commit). Ignore the older `p12vizha-unslop-home.patch` |
| Google Fonts unreachable in Claude's sandbox | Sandbox network allowlist | Previewed with local copies of the same fonts via `next/font/local` (preview-only, not committed). Production uses `next/font/google` and loads normally on Vercel |
| Local preview without Supabase | No credentials in sandbox | Preview copy mocked `getPublicEvents` / `getPublicEventBySlug` / `getPublicRegistrationFields` in `lib/db/queries.ts` (preview-only) |
| `next dev --webpack` rendered unstyled | Project uses `@tailwindcss/turbopack`, no PostCSS config for webpack | Always run default Turbopack `next dev` |
| Symlinked `node_modules` broke Turbopack in preview | Turbopack rejects symlinks outside root | Use a hard-linked copy (`cp -al`) |
| Next.js security advisory | npm reports a known vulnerability in **next 16.4.3** | Upgrade Next.js separately (own commit), re-run tests |
| Hack2skill form link showed "Page Not Found" in Claude's browser | Not signed in | Sign in first; forms only render for registered participants |

---

## 6. Open items / next steps

1. Apply + push the patch; verify Vercel preview (dashboard especially), then merge/promote.
2. Upgrade Next.js (security advisory).
3. Delete unused `gradientForKey` + `GRADIENTS` in `lib/db/helpers.ts`.
4. Buildathon: wait for results. If selected → start the Google rebuild exactly as promised in §3 (Firebase/Cloud Run/Firestore, Gemini + Nano Banana, Agent Skills tournament engine, AI Studio + Antigravity).
5. Optional: unslop "story" video for socials (needs Playwright + ffmpeg); install unslop as a reusable skill.

---

## 7. How to resume in a new chat

1. Make sure this file is committed and pushed (`docs/PROJECT-LOG.md`).
2. Start the new chat with: *"Continue p12Vizha from `docs/PROJECT-LOG.md` in Pavithran-P12/EventPlatform."*
3. Claude should read this file, `docs/setup.md` and `docs/startup-buildathon-2026-submission.md` before changing anything, and append new decisions + an updated edit count here at the end of each session.
