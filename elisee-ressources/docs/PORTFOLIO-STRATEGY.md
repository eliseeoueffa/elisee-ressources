# Portfolio strategy — Elisée Ouéffa Codja

This document goes with the redesigned site. All the copy below is already on the site, in `src/content/portfolio.ts` and `src/config.ts`. Edit it there and the site updates.

**How to read the flags**

- ✅ **Confirmed**: you gave me this, or I checked it on a live page.
- ⚠️ **To verify**: worded carefully, but confirm it before you share the site widely.
- ➕ **To add**: missing information that would make the site stronger. It is not on the site yet.

What I checked online (14 Dec 2026):

- **Itaja:** the checkout (`checkout.getitaja.com`) and the payment pages (`pay.getitaja.com`) are live. Payment pages say *"Secure payment, collected by Itaja on behalf of the seller. Your receipt is sent by email."* They are available in French and English.
- **Daloura:** live web app at `daloura.elisee.workers.dev`. You add a hairstyle, take a selfie and see the look on your face. Your circle votes and you keep a journal of your hairstyles. The first try is free and you don't need an account to start.

I could not check LinkedIn, Mollet/Koelo, Waga/VacAI, TAMA Studio or MassKode from this session.

---

## 1. Final positioning recommendation

**Your proposal:** *Product Builder & Growth Strategist*, with *Product Strategy · Fintech · Growth · AI*.

**Critique**

- *Product Builder* is strong. It says you ship, it covers both founder and PM, and it avoids "manages backlogs".
- *Growth Strategist* weakens it. "Strategist" reads as advisory without execution, which is the exact perception you want to avoid. With about four years of experience, it can also sound inflated to recruiters.
- Two titles joined with "&" split attention. In five seconds, a visitor should remember one identity.

**Recommendation (on the site)**

- **Identity (giant type):** PRODUCT BUILDER
- **Specialties line:** Product Strategy · Fintech · Growth · AI (your wording, kept)
- **Positioning statement:** *I build digital products and the business around them, from the customer problem to the first payment.*
- **Proof line:** *Co-founder at Lixali Studio, where I build Itaja: payment infrastructure that lets digital businesses sell and get paid across African and international markets.*

The statement carries "growth" and "business" without the word *strategist*. "First payment" ties product to revenue, which is your differentiator and directly echoes Itaja.

Alternatives, if you want a different tone:

- *Product & Growth Builder*: closer to your original.
- *Product Builder — Fintech & Monetization*: sharper, but narrower.

---

## 2. Website architecture

It follows the reference: a fixed name and photo, and numbered cards that scroll over them. A top navigation and a dark closing card are added for conversion.

| # | Section | Purpose | Anchor |
|---|---|---|---|
| — | Hero card | Identity in five seconds: who, what, where, availability | top |
| — | Marquee | Scannable areas of expertise | — |
| 01 | Selected work | Evidence first: Itaja in depth, then 4 projects with honest status | `#work` |
| 02 | About | The QA → PM → founder story and how it shapes your thinking | `#about` |
| 03 | Experience | Reverse-chronological roles | `#experience` |
| 04 | Expertise | Capabilities in 4 categories | — |
| 05 | Tools | A curated set, grouped | — |
| 06 | Education | Degree and programs | — |
| 07 | Free resources | Thought leadership: your free AI skills (in French) and newsletter | `#resources` |
| 08 | Let's talk | Closing statement, topics, contact | `#contact` |

**Why Work comes before About:** visitors trust evidence more than self-description. Itaja is your strongest proof, so it appears at the first scroll.

**The resource pages** (`/ressources/...`) stay in French with the same design.

---

## 3. Complete copy for every section

### Hero

- **Purpose:** clear identity within five seconds.
- **Giant type:** ELISÉE OUÉFFA CODJA / PRODUCT BUILDER
- **Card:**
  - Elisée Ouéffa Codja — Co-founder, Lixali Studio
  - Francophone West Africa · Working internationally ⚠️ *add your city if you want it shown*
  - Status pill: **Open to product roles, advisory and partnerships** ⚠️ *keep it only if true*
  - Eyebrow: PRODUCT BUILDER — PRODUCT STRATEGY · FINTECH · GROWTH · AI
  - Statement: **I build digital products and the business around them, from the customer problem to the first payment.**
  - Lead: Co-founder at Lixali Studio, where I build Itaja: payment infrastructure that lets digital businesses sell and get paid across African and international markets.
- **CTAs:** *See selected work* (primary) · *Let's talk* (secondary)
- **Visual:** your portrait at full height on the right, with a small avatar in the card. Replace it with a professional photo when you have one; it is the image people remember.

### Marquee

Product strategy ✳ Fintech ✳ Monetization ✳ Go-to-market ✳ Growth ✳ AI products ✳ Mobile Money ✳ Quality

### 01 — Selected work

Intro: *Products I have built, managed or explored, with an honest status for each.*

Copy is in section 5.

### 02 — About

**Headline:** From testing products to building them.

> I started in software quality assurance. Testing products taught me how they break, and how often the cause sits upstream: an unclear problem, a fuzzy decision, a missing edge case.
>
> So I moved upstream. As a Product Manager in fintech and AI, I learned to turn customer problems into decisions a team can build and a business can measure.
>
> Today I co-found Lixali Studio and build Itaja. I work across the whole lifecycle: spotting the opportunity, shaping the product, launching it, positioning it, distributing it and making it pay.
>
> My QA background still shows. I ask "what happens when this fails?" early, and I care about the details that make a product trustworthy, especially where money moves.

### 03 — Experience

Copy is in section 4.

### 04 — Expertise

| Product Strategy & Management | Product Marketing & Growth | Fintech & Monetization | Technology, QA & AI |
|---|---|---|---|
| Opportunity and problem discovery | Positioning and messaging | Payments and checkout flows | Test strategy and automation |
| Product vision and roadmap | Go-to-market and launch | Mobile Money products | Release quality |
| Prioritization and trade-offs | Distribution channels | Pricing and business models | AI product design |
| Specs teams can ship from | Activation and retention loops | Trust and compliance-aware UX | Working closely with engineers |

⚠️ Remove any capability you cannot back up with a concrete example in an interview.

### 05 — Tools

- **Product & delivery:** Notion, Jira, Asana
- **Quality & engineering:** Playwright, GitHub Actions, Sentry, Cursor
- **Growth & analytics:** PostHog, Braze

➕ Add only tools you have used for real (for example Figma, or an analytics or payments tool used on Itaja).

### 06 — Education

| Type | Title | Organization / year |
|---|---|---|
| Degree | Energy Engineering & Sustainable Development | ➕ school, level (BSc/MSc), years |
| Product | Product Management | Digital Valley ➕ year |
| Product | ProductDive | ➕ program name, year |
| AI | AI Career Essentials | ALX ➕ year |
| Startups | Founder Academy | ➕ organizer, year |
| Startups | Talent 4 Startups | ➕ organizer, year |

### 07 — Free resources

*I share the AI skills and tools I use, for free. In French.* This is followed by the resource list and the newsletter form.

### 08 — Let's talk

> **If you are building a product that needs to reach users and make money, especially in or across African markets, I would like to hear about it.**

Topics: Product leadership · Fintech & monetization · Product growth · AI products · Strategic collaborations · Consulting & advisory

- **CTA:** *Message me on LinkedIn*
- **Channels:** email (➕ set `email` in `src/config.ts`; it is empty for now, so it is hidden), LinkedIn, Substack, Instagram.

---

## 4. Experience descriptions

Reverse chronological. ⚠️ Confirm the order of Waga, Mollet and TAMA Studio, and add every date.

**Lixali Studio — Co-founder, Product & Growth** · ➕ start date – Present

- *On the site:* Product strategy and growth for the studio's products, starting with Itaja.
- ➕ *Add:* team size, products shipped (MakiSend is also published under lixalistudio.tech; add it if it belongs to the studio), and one or two outcomes.

**Waga — Product Manager** · ➕ dates

- *On the site:* Product management on VacAI, an AI-powered product.
- ➕ *Add:* what VacAI does and for whom, your scope (discovery, roadmap, launch…), and one result.

**Mollet (now Koelo) — Product Manager** · ➕ dates

- *On the site:* Product management on a Mobile Money–based mobile finance product.
- ⚠️ *Verify:* the exact relationship to Koelo (rebrand of the same product, or a new product that absorbed it).
- ➕ *Add:* users, features you owned, results.

**TAMA Studio — Product & Marketing** · ➕ dates, exact title

- *On the site:* Product and marketing work across the studio's projects.
- ➕ *Add:* which projects, and what you changed.

**MassKode — QA Engineer & Consultant** · ➕ dates, exact title

- *On the site:* Software quality assurance, test strategy and QA consulting.
- ➕ *Add:* clients or industries (if you may name them), automation you set up, quality improvements.

**Template for each "contribution / outcome" line**

> **[Action verb]** [what you did] **so that** [who benefited] **→** [measurable result or concrete change].

For example: *Led the redesign of the onboarding flow so that new users could fund their wallet on day one → [X]% activation.* Only use real numbers. If you have none, describe the change ("cut the release checklist from two days to half a day").

---

## 5. Project case study narratives

### Itaja — Monetization infrastructure (featured)

- **Status:** Building · Checkout live ⚠️ *say private beta, public or another stage*
- **Product context:** Digital businesses in Africa build for global and local customers at the same time. Getting paid means dealing with Mobile Money, cards, currencies and borders, and most global payment tools were not designed for that mix.
- **Problem / opportunity:** How can a small software or content business accept payments from anywhere, without building and maintaining its own payment stack?
- **Who it is for:** SaaS businesses, app developers, gaming studios and digital product creators. ✅
- **My role:** Co-founder, Product & Growth. I define what we build and for whom, shape the product experience and lead how Itaja reaches and wins its first customers. ⚠️ *Adjust to your real split with your co-founder(s).*
- **Strategic decisions** ➕ *Not on the site yet.* Write 2 or 3, for example:
  - Why hosted checkout pages first, rather than an API-first approach (or the opposite).
  - Which payment methods and countries come first, and why.
  - The pricing model.
  - Who you target first among SaaS, game studios and creators.
- **Execution (verified):**
  - Hosted checkout and payment pages that sellers can share with their buyers ✅
  - Payments collected by Itaja on behalf of the seller, with an emailed receipt for every buyer ✅
  - Payment pages available in French and English ✅
- **Outcomes and impact:** ➕ This is the most important gap on the site. Add 2–3 of:
  - merchants onboarded
  - countries or currencies supported
  - payment methods
  - volume or number of transactions
  - time to first payment for a new seller
  - waitlist size
- **Visual:** ➕ Replace the typographic tile with a real screenshot of the Itaja checkout or the seller dashboard, using demo data.

### Mollet → Koelo — Mobile finance

- **Status:** Rebranded as Koelo ⚠️
- **Context:** A mobile finance product built around Mobile Money. ✅
- **My role:** Product Manager ✅ ➕ scope
- ➕ **Problem, decisions, execution, outcomes:** to write with you. They are not on the site to avoid inventing them.

### VacAI — AI product at Waga

- **Status:** not shown until confirmed ⚠️
- **On the site:** An AI-powered product developed at Waga. Role: Product Manager.
- ➕ One sentence on what VacAI does and for whom. Without it, this card is the weakest on the page. If you cannot share details, consider removing the card and keeping only the Waga experience line.

### Daloura — Beauty tech

- **Status:** Live web app · Early version ✅ (online at a workers.dev address)
- **On the site:** Try a hairstyle on your own face before going to the salon. Upload a selfie, preview the look, let your circle vote and keep a journal of your hairstyles. ✅
- **My role:** Product exploration: concept and first version ⚠️
- **Visual:** a real screenshot of the Daloura home screen is on the site ✅
- ➕ *Add:* a custom domain before you promote it, plus first usage signals (number of tries or votes).

### BIGA — Personal AI operating system

- **Status:** Concept · Exploration ✅ (presented as a concept, not a launched product)
- **On the site:** A personal AI operating system to help people run their personal and professional lives in one place. Role: problem framing and concept.
- ➕ *Optional:* one sentence on the insight that started it.

---

## 6. Recommended metrics and proof points

Collect these in priority order. Even one real number in the Itaja card will change how credible the page feels.

1. **Itaja:** merchants or sellers live, countries or currencies, payment methods, transactions or volume, time to first payment.
2. **Mollet/Koelo:** users or wallets, a feature adoption rate, a launch you led.
3. **QA:** test coverage or automation you introduced, fewer production incidents, release cycle time.
4. **Growth:** a channel you opened, a conversion rate improved, an audience you built (Substack subscribers, LinkedIn followers, if meaningful).
5. **Social proof:** 1–2 short testimonials from a founder, a manager or a client, with their name and title.

---

## 7. CTA strategy

| Location | CTA | Goal |
|---|---|---|
| Top nav (always visible) | **Let's talk** | Contact at any moment |
| Hero | **See selected work** / Let's talk | Move visitors to the evidence first |
| Daloura card | Try Daloura | Show a live product |
| Free resources | Resource links + newsletter | Keep a relationship with people who are not ready to talk yet |
| Closing card | **Message me on LinkedIn**, then email, Substack, Instagram | Main conversion |

➕ When you are ready, add a booking link (for example a 20-minute call) and a public professional email. They convert better than LinkedIn alone for advisory work.

---

## 8. Visual direction (implemented)

- **Palette:**

  | Role | Color |
  |---|---|
  | Background | `#E9EFE8` |
  | Text | `#111813` |
  | Accent | `#78C58A` (buttons, dots, marquee) |
  | Cards | `#FFFFFF` |
  | Small accent text | `#2F7A45` (for readable contrast on white) |

- **Type:** Space Grotesk for the giant name, headings and statements. Inter for body text.
- **Layout:** asymmetric. The giant name and role are fixed on the left, the portrait is fixed on the right, and the cards in the central column scroll over them.
- **Imagery:** real photo and real product screenshots only. No stock images or AI illustrations. The Itaja tile is typographic until you have a real screenshot.
- **Motion:** a slow keyword marquee and a gentle fade-up of cards as they appear. Both are turned off for visitors who prefer less motion.
- **Mobile:** name, then photo, then cards overlapping the photo. The nav keeps *Work*, *About* and *Let's talk*.

## 9. Navigation and interaction recommendations

- A sticky top nav with 4 anchors and one CTA. Keep it to that.
- Each card is a numbered section, (01) to (08), so visitors know where they are.
- **Next step:** give Itaja its own case-study page (`/work/itaja`) once you have decisions, screenshots and metrics. Link to it from the featured card.
- Track the CTAs in Umami. The `data-umami-event` attributes are already in place: *Hero: See my work*, *Contact: LinkedIn*, and so on. Fill in `umamiWebsiteId` in `src/config.ts`.

## 10. Implementation-ready checklist

Before you share the site:

- [ ] Confirm the dates and the order of every role. Add the dates in `experience` (`src/content/portfolio.ts`).
- [ ] Confirm the exact titles at Waga, Mollet, TAMA Studio and MassKode.
- [ ] Itaja: confirm the stage and add 2–3 real metrics and 2 strategic decisions.
- [ ] Itaja: add a real screenshot to `public/projects/` and reference it.
- [ ] VacAI: add one factual sentence, or remove the card.
- [ ] Mollet/Koelo: confirm the rebrand wording.
- [ ] Daloura: confirm your role, and move it to a custom domain before you promote it.
- [ ] Education: add schools, organizers and years.
- [ ] Contact: add a public professional email (`email` in `src/config.ts`).
- [ ] Availability pill: keep it only if you are truly open to roles and advisory work.
- [ ] Location: add your city if you want it shown.
- [ ] Photo: use a professional portrait if possible (same file name, `public/elisee.jpg`).
- [ ] Set your final domain in `astro.config.mjs` (`site:`).
- [ ] Fill in `umamiWebsiteId` and the Kit form IDs.

---

## Final quality control

| Criterion | Score | Why, and what would raise it |
|---|---|---|
| Positioning clarity | 9/10 | One identity (Product Builder) and one statement. Visible above the fold. |
| Professional credibility | 6/10 | Real products and honest statuses, but no dates or metrics yet. **Biggest lever:** Itaja numbers and role dates. |
| Differentiation | 8/10 | Product × payments × emerging markets, with a QA mindset, is a rare combination. Itaja makes it concrete. |
| Storytelling | 8/10 | The arc "from testing products to building them" is clear and short. |
| Evidence of execution | 6/10 | Two live products verified (Itaja checkout, Daloura). Outcomes are still missing. |
| International appeal | 8/10 | English, a global-standard layout, and the African market framed as expertise, not a limitation. |
| Visual coherence | 9/10 | One system across the home page and the resource pages. |
| Conversion potential | 7/10 | CTA always visible and a strong closing statement. It would rise with an email and a booking link. |

**What I removed or avoided on purpose:**

- "Strategist" in the title.
- Generic claims ("passionate about…").
- Any invented metric or date.
- Presenting BIGA as a launched product.
- A status for VacAI that I could not confirm.
