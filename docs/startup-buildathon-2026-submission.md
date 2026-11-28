# p12Vizha – Startup Buildathon India 2026 Submission Record

**Event:** Startup Buildathon India 2026 (Hack2skill · Google DeepMind · Google Cloud · nasscom)
**Submitted:** 15 Nov 2026
**Founder:** Pavithran M (solo)
**LinkedIn:** https://www.linkedin.com/in/pavithranm/
**Live v1:** https://p12vizha.vercel.app
**Pitch deck:** `p12Vizha_Idea_Submission_8pages.pdf` (8 pages, built on the official template)

---

## Module 1 – Startup/Project Details (Idea Stage Startup)

**Project Team Name / Potential Startup Name**
p12Vizha

**Are you planning to build a venture out of this project?**
Yes

**How many members are working together on this?**
1

**Intended Industry/Vertical**
Software as a service (SaaS)

**Founder(s), role/title and LinkedIn URL**
Pavithran M – Founder & Full-Stack Developer (Product, Engineering & Operations) – https://www.linkedin.com/in/pavithranm/

**Email ID(s) of the founding team/founder**
Pavithran's own email address

**Brief bio, background, experience and complementary skills**
> Pavithran M – solo founder of p12Vizha, an event registration and payments platform built at the Meta Global AI Developer Hackathon. We are now rebuilding p12Vizha on Google products (Gemini, Firebase, Google Cloud, Maps) to add AI-organised tournament brackets for any competition. .NET + Angular developer at Agilysys since Dec 2025, shipping releases for Agilysys Spa, a booking platform built on production Azure, Jenkins and Rancher pipelines; Super Squad Award 2026. Before that, 3.5+ years at Infosys in real-time .NET support, leading incident calls, mentoring juniors and leading a module. Earlier ran a construction business with ~25 staff across South India and digitised its invoicing and site tracking. Pursuing an MBA in AI & Data Science (Manipal University Jaipur). Also built a real-time badminton tournament scoring app.

**How long have you been working as a team?**
< 12 months

---

## Module 2 – Product / Idea Details

**Challenge**
Open Innovation

**One-sentence summary of the product**
> p12Vizha is an AI-powered event and tournament platform that lets grassroots organisers create an event page, collect registrations and payments, and auto-generate fixtures in minutes, built with Gemini on Google Cloud.

**Main problem being solved**
> Grassroots event organisers in India – local sports tournaments, college fests and community events – run everything on WhatsApp groups, Google Forms, UPI screenshots and spreadsheets. Payments are verified manually one screenshot at a time, entries get lost, and tournament fixtures are drawn by hand and break whenever a team drops out or a match overruns. Participants have no single place to check their registration, schedule or results. Existing ticketing platforms are built for large paid events and are too costly and complex for these small organisers, so they waste hours of admin on every event and lose revenue through missed or unverified payments.

**Typical user/customer**
> Primary: grassroots organisers – sports clubs and academies running cricket, badminton or football tournaments, college fest committees, and community and cultural event organisers, especially in Tier-2 and Tier-3 cities. They are often volunteers or small teams with no technical staff and a tight budget. Secondary: participants and teams who register, pay and follow schedules and results on their phones.

**Solution**
> p12Vizha is a single mobile-first platform for running an event end to end. The organiser describes the event in plain language and Gemini generates the event page, registration form and categories. Participants register and pay by UPI or card, with automatic confirmation, so nobody checks screenshots. For tournaments, an AI agent builds fair brackets and fixtures for knockout, league or round-robin formats and re-plans them when teams withdraw or matches overrun. Participants get live schedules, scores and results, and organisers get a dashboard of entries, revenue and check-ins with one-click export.

**Stage of product**
Minimal Viable Product (MVP) – v1 (registration + payments) is built and live; the Google rebuild adds the AI tournament engine.

**Potential business model**
> Freemium SaaS. Free tier: create events and take registrations, with a small platform fee on each paid registration on top of gateway charges, so organisers pay nothing upfront. Pro plan (monthly or per event): the AI tournament engine, custom branding, advanced analytics, bulk messaging and AI-generated posters. Later revenue: sponsor placements and a sponsor marketplace that connects local brands with events, plus white-label plans for academies, colleges and sports associations.

**Primary competitors and differentiation**
> 1) Ticketing platforms (Townscript, KonfHub, BookMyShow/District): built for large ticketed events and conferences, with no tournament management, and too heavy for grassroots organisers. 2) Sports apps (CricHeroes, Playo): focused on one sport, on scoring or on venue booking rather than end-to-end registration plus payments. 3) The status quo of Google Forms, WhatsApp and Excel: free but manual and error-prone. p12Vizha is different because it combines registration, payments and AI fixture management for any event or sport in one platform. Gemini creates the event setup from a description and re-plans brackets automatically, and the platform is priced for small organisers with a free start.

**Primary and secondary target countries**
> Primary: India, starting with Tier-2 and Tier-3 cities in South India, then expanding nationally. Secondary: South Asian markets with similar grassroots sports and event cultures – Sri Lanka, Bangladesh and Nepal – plus the UAE and other Gulf countries with large Indian community and sports-club networks.

**Pitch deck**
`p12Vizha_Idea_Submission_8pages.pdf`

**How AI will be used**
> 1) Event creation: the organiser describes the event in plain language and AI generates the event page, registration form fields, categories and pricing. 2) Tournament engine: an AI agent creates fair brackets and fixtures (knockout, league, round-robin, seeding) and re-plans them when teams withdraw, venues change or matches overrun. 3) Organiser assistant: a natural-language chat over event data, answering questions like "who hasn't paid?" or "what's next on court 2?". 4) Creative generation: AI-generated posters and social media creatives to promote each event. 5) Smart notifications: summaries and reminders personalised for participants.

**Google AI models selected**
- Gemini API
- Nano Banana

**How the selected models will be leveraged**
> Gemini API: Gemini Flash powers event-page and form generation and the organiser assistant, returning structured JSON that maps straight onto our data model. Gemini Pro handles multi-constraint tournament scheduling across teams, courts, time slots and availability. Function calling lets the tournament agent read and update fixtures in Firestore, and Flash-Lite handles high-volume notifications and summaries at low cost. Nano Banana generates event posters and Instagram-ready creatives from the event details, so organisers with no design skills can promote their events immediately. Together these remove the manual work of setup, scheduling and promotion that organisers struggle with today.

**Development platforms**
- Google AI Studio
- Google Antigravity

**Deploying and scaling on Google Cloud**
> Frontend: a PWA on Firebase Hosting with a global CDN. Backend APIs and payment webhooks run on Cloud Run in asia-south1 (Mumbai) for low latency in India, autoscaling from zero to handle tournament-day spikes. Data: Cloud Firestore for events, registrations and fixtures, with realtime listeners for live scores. Firebase Authentication handles Google sign-in and phone OTP. Cloud Storage holds posters and uploads, Cloud Tasks and Pub/Sub run background jobs such as notifications and bracket regeneration, and Secret Manager stores API keys. Cloud Monitoring and Logging track performance, and CI/CD runs through Cloud Build. Gemini runs through the Gemini API, with a move to Vertex AI as usage grows for enterprise quotas and governance.

**How did you hear about the Buildathon?**
Fill in what was actually submitted (suggested: "Through the Hack2skill platform").

---

## Pitch deck content (8 slides)

### 1. Overview
- **Team Name:** p12Vizha
- **Team Size:** 1 (Solo founder – Pavithran M)
- **Problem Statement:** Grassroots event organisers in India run registrations, payments and fixtures across WhatsApp, Google Forms, UPI screenshots and spreadsheets – leading to lost entries, manual payment checks and broken tournament schedules.

### 2. Problem Statement
- **Too many disconnected tools.** Local tournaments, college fests and community events stitch together 4–5 tools – Google Forms, UPI screenshots, Excel and WhatsApp groups – just to run one event.
- **Manual payment reconciliation.** Organisers verify screenshots one by one and chase participants to confirm who has paid.
- **Fixtures are drawn by hand.** Brackets for cricket, badminton or quiz tournaments are made manually and fall apart when teams drop out or matches overrun.
- **No single source of truth.** Registration status, schedules and results are scattered across chats.
- **Existing platforms don't fit.** Ticketing platforms are built for large paid events – too costly and complex for small organisers in Tier-2 and Tier-3 cities.
- **Result:** hours of admin per event, lost revenue, and a poor experience for participants.

### 3. Proposed Solution
p12Vizha – one platform where any organiser can create an event page, collect registrations and payments, and run the event end to end.
- **Event creation in minutes** – describe the event in plain language; Gemini generates the event page, registration form and categories.
- **Integrated payments** – UPI / card payments with automatic confirmation; no screenshots.
- **AI tournament engine** – Gemini builds fair brackets and fixtures for any format (knockout, league, round-robin) and re-plans when teams drop out or matches overrun.
- **Live updates for participants** – registration status, schedules, scores and results in one place.
- **Organiser dashboard** – entries, revenue, check-ins and one-click exports.

*The first version (registration & payments) was built at the Meta Global AI Developer Hackathon; now being rebuilt on Google's AI and cloud stack with the AI tournament engine added.*

### 4. Solution Architecture
- Organisers & Participants → **Web App (PWA)** on Firebase Hosting → **Firebase Auth** (Google sign-in, phone OTP)
- Web App → **Backend services** (Cloud Run / Cloud Functions: event, registration & payment APIs, webhooks)
- Backend → **Gemini API** (event generation, brackets, assistant) · **Cloud Firestore** (events, entries, fixtures – realtime) · **Payment gateway** (UPI / cards, webhook confirmation) · **Google integrations** (Maps, Sheets export, FCM push)
- Gemini API → **Tournament Agent** built with Google Agent Skills (generate bracket, reschedule fixtures, answer organiser queries)
- Realtime Firestore listeners push live scores and schedule changes; prompts prototyped in Google AI Studio; platform rebuilt using Google Antigravity.

### 5. Google AI Tools
- **Google AI Studio** – prototype and tune prompts for event-page generation and bracket planning, test structured (JSON) outputs, manage Gemini API keys.
- **Google Antigravity** – agentic development environment to rebuild p12Vizha on Firebase and Cloud Run faster: scaffolding, refactoring, testing and deployment.
- **Google Agent Skills** – reusable skills for the Tournament Agent:
  - Generate bracket – fixtures for knockout, league or round-robin formats from the entry list.
  - Reschedule fixtures – re-plan when a team withdraws, a venue is unavailable or a match overruns.
  - Organiser assistant – answer "who hasn't paid?" or "what's next on court 2?".
- Status: planned for the rebuild during the buildathon.

### 6. Google AI Models
- **Gemini Flash (latest)** – event-page and form generation, organiser assistant.
- **Gemini Flash-Lite** – notifications, summaries, categorising registrations.
- **Gemini Pro** – multi-constraint tournament scheduling across courts, time slots and team availability.
- **Gemini Image (planned)** – event posters and social-media creatives.
- All models accessed through the Gemini API via Google AI Studio.

### 7. Roadmap & Impact
- **Phase 1 – Rebuild on Google:** Firebase + Cloud Run rebuild; Gemini-powered event creation; payments and organiser dashboard.
- **Phase 2 – AI tournament engine:** agent-driven brackets and live rescheduling for cricket, badminton, quizzes and more.
- **Phase 3 – Scale:** organiser analytics, sponsor marketplace and regional-language support.
- **Who it serves:** grassroots organisers – sports clubs, college fests and community events in Tier-2 and Tier-3 cities.
- **Impact:** cut hours of manual admin per event, eliminate payment-screenshot checks, one place for participants.
- **Founder:** Pavithran M – .NET + Angular developer (Agilysys) · linkedin.com/in/pavithranm · p12vizha.vercel.app

### 8. Thank you

---

## Commitments to keep consistent if selected
- Rebuild on Google stack: Firebase Hosting, Firebase Auth, Cloud Firestore, Cloud Run (asia-south1), Cloud Storage, Cloud Tasks / Pub/Sub, Secret Manager, Cloud Build, Cloud Monitoring.
- AI: Gemini API (Flash, Flash-Lite, Pro) + Nano Banana for posters; Tournament Agent using Google Agent Skills; built with Google AI Studio and Google Antigravity.
- Headline features to demo: natural-language event creation, UPI/card payments with auto-confirmation, AI bracket generation + rescheduling, live scores, organiser assistant, AI posters.
- Business model: freemium + per-registration platform fee, Pro plan for AI tournament tools, sponsorships later.
- Market: India first (South India Tier-2/3), then Sri Lanka, Bangladesh, Nepal, UAE/Gulf.
