<div align="center">

<img src="images/logo.png" alt="Peritus logo" width="160" />

# Peritus Business Solutions

**Virtual CFO · Accounting · Advisory**

*Global Virtual CFO, accounting, process consultancy, and Indian statutory compliance across 5 countries since 2014.*

[Live site](https://peritus-official.onrender.com) · Google AI Studio → GitHub → Render · Gemini chatbot · Resend email

</div>

---

## Table of Contents

1. [Overview](#overview)
2. [Brand & Logo](#1-brand--logo)
3. [Global UI](#2-global-ui-on-every-page)
4. [Site Images](#3-site-images)
5. [Home](#4-home-page-)
6. [About Us](#5-about-us-about)
7. [Services](#6-services-services)
8. [Life at Peritus](#7-life-at-peritus-life-at-peritus)
9. [Careers](#8-careers-careers)
10. [Contact](#9-contact-contact)
11. [Animations & Interactions](#10-animations--interactions-summary)
12. [Content Gaps](#11-content-gaps-not-visible-in-the-recording)
13. [Tech & Deployment](#12-tech--deployment-notes)

---

## Overview

This README documents the full content, structure, visuals and animations of the Peritus website, compiled by stepping through a screen recording of the live site frame by frame. All images in `images/` and `images/screens/` were captured from that recording.

| Item | Detail |
|---|---|
| **Live site** | https://peritus-official.onrender.com |
| **Built with** | Google AI Studio → GitHub → Render |
| **Chatbot** | Gemini-powered "Peritus AI Assistant" (`GEMINI_API_KEY`) |
| **Forms** | Contact and Careers forms send email via Resend |
| **Routes** | `/` (Home), `/about`, `/services`, `/life-at-peritus`, `/careers`, `/contact` |

> ⚠️ **Placeholder content:** emails, phone number, team photos, clients and testimonials are fake/test content only.

![Home hero](images/screens/02-home-hero.jpg)

---

## 1. Brand & Logo

<p align="center"><img src="images/logo.png" alt="Peritus logo" width="200" /></p>

| Item | Detail |
|---|---|
| Company name | **Peritus Business Solutions** |
| Tagline | VIRTUAL CFO · ACCOUNTING · ADVISORY |
| Logo mark | A globe made of multicoloured dots/ellipses (blue, green, orange, red, purple) above the wordmark |
| Wordmark | "PERITUS" in small-caps serif, dark red/maroon |
| Header logo | Sits directly on the white navbar, top-left |
| Footer logo | Same mark inside a white rounded square tile, next to "Peritus Business Solutions" in a serif face, with the tagline underneath |

### Visual style (approximate, from the recording)

![Dark mode (Midnight → Light toggle)](images/screens/27-dark-mode.jpg)

- **Palette:** deep navy/ink for dark bands and headings, purple accent (active links, eyebrows, hover states, progress bars), off-white/light-grey surfaces, green for positive metrics and the WhatsApp button.
- **Typography:** an editorial serif for headings, a clean geometric sans for body, labels and buttons. Eyebrow labels are small, uppercase, letter-spaced and purple.
- **Cards:** rounded corners, thin borders, soft shadows. Numbered cards (01, 02…) with a small category tag at top right.
- **Themes:** light by default; a theme toggle labelled **"Midnight"** switches to dark mode, where the label changes to **"Light"**.

---

## 2. Global UI (on every page)

### Navbar (sticky)
- Logo → **Home · About Us · Services ▾ · Life at Peritus · Careers · Contact Us**
- Active page shown with a purple underline
- **Services dropdown:**
  1. Accounting Services (Virtual CFO)
  2. Business Consultancy & SOPs
  3. Tax Services & Statutory Filings
  4. Entity Formation & Corporate Services
- **Search** box ("Search…")
- **Theme toggle** (Midnight / Light)
- **CTA button:** DISCUSS REQUIREMENTS ↗ (dark navy)

### Floating buttons (bottom right)
- 🟢 **WhatsApp** button (green)
- 🟣 **AI assistant** button (purple gradient, sparkle icon); turns into a ✕ when the chat is open

### Peritus AI Assistant (chatbot)

![Home Hero Chatbot](images/screens/01-home-hero-chatbot.jpg)
- Header: **Peritus AI Assistant** — *Practice guide & navigation*, with reset, expand and close icons
- Opening message: *"Hi, I am Peritus AI Assistant. How can I help you?"*
- Input placeholder: *"Ask about services, GST/TDS, ROC, or …"*; **Send** button turns into a red **Stop** button while generating
- Typing state: animated dots + *"Researching answer…"*
- Sample reply shown in the recording (to the message "Hi"): a bulleted overview of the firm, including *"Careers: We offer remote-first opportunities for finance professionals across India."*, followed by *"General information only, not professional advice."* and *"Please Contact Us if you would like to discuss a specific engagement or require a tailored consultation. Want more detail?"* with a **Contact Us ↗** chip button
- Note: the opening statement is to be corrected by the site owner

### Footer

![Footer](images/screens/22-footer.jpg)
- Logo + description: *"Global Virtual CFO, accounting, process consultancy, and Indian statutory compliance across 5 countries since 2014."*
- **NAVIGATION:** Home, About Us, Services, Life at Peritus, Careers, Contact Us
- **PRACTICES:** Accounting & CFO, Consultancy & SOPs, Tax Services, Corporate & ROC, Security & Data Governance
- **DIRECT CONTACT:** aviksinghvi09@gmail.com · +91 95101 11608 · **CONTACT PARTNERS →** button
- © 2026 Peritus Business Solutions. All rights reserved.
- Disclaimer: *"General information only: regulatory timelines and tax or ROC compliance outcomes depend on entity facts and statutory provisions, and do not constitute formal legal or tax advice."*
- Legal links: Security · Privacy Policy · Terms of Use · Cookie settings

---

## 3. Site Images

The site reuses a small set of dark, cinematic, AI-style photos. Images start as grey gradient placeholders and fade in as they load.

| # | Image | Description | Where it appears |
|---|---|---|---|
| 1 | <img src="images/hero-skyline-desk.jpg" width="260"/> | Night city skyline office desk: wooden desk by a floor-to-ceiling window, monitor with charts, brass lamp, mug labelled "CFO", leather chair and bookshelf | Home hero, Careers hero, Life at Peritus "Our Working Model" |
| 2 | <img src="images/analytics-monitor.jpg" width="260"/> | Analytics monitor with brass lamp, green line/area charts | Services hero, Services panel 01, About roadmap item 02 |
| 3 | <img src="images/boardroom.jpg" width="260"/> | Boardroom with executives around a long dark table | About hero, About roadmap items 01 and 06, Contact hero |
| 4 | <img src="images/corridor.jpg" width="260"/> | Corridor / secure vault, warm-lit glass-walled hallway | Home "Treasury & Liquidity Analytics" card, Life at Peritus hero, About roadmap item 05 |
| 5 | <img src="images/ledger-books.jpg" width="260"/> | Stack of leather ledgers on a stone desk with a pen | Home "Balance Sheet & Ledger Rigor" card, Services panel 03 |
| 6 | <img src="images/skyline-dusk.jpg" width="260"/> | City skyline at dusk over water | Home "Cross-Border Statutory Governance" card, Services panels 02 and 04, About roadmap item 04 |
| 7 | <img src="images/nidhi-menon.jpg" width="260"/> | Nidhi Menon portrait (teal saree), fades in from a pale placeholder | About → Leadership Profiles |
| 8 | <img src="images/ps-monogram.jpg" width="260"/> | "PS" monogram tile, Chartered Accountant · 20+ years practice | About → Leadership Profiles (Pooja Singhvi) |

> Frames were captured from a screen recording, so a mouse cursor is visible on a couple of images. Replace them with the original assets from the repo for production use.

---|---|---|
| 1 | **Night city skyline office desk** — wooden desk by a floor-to-ceiling window, monitor with charts, brass lamp, mug labelled "CFO", keyboard, leather chair and bookshelf | Home hero (full-width), Careers hero, Life at Peritus "Our Working Model" |
| 2 | **Analytics monitor with brass lamp** — green line/area charts on a dark desk | Services hero, Services panel 01, About roadmap item 02 |
| 3 | **Boardroom** — executives around a long dark table with a city view | About hero, About roadmap items 01 and 06, Contact hero |
| 4 | **Corridor / secure vault** — warm-lit, glass-walled hallway | Home "Virtual CFO · Treasury & Liquidity Analytics" card, Life at Peritus hero, About roadmap item 05 |
| 5 | **Stack of leather ledgers** on a stone desk with a pen | Home "Corporate Accounting · Balance Sheet & Ledger Rigor" card, Services panel 03, About roadmap |
| 6 | **City skyline at dusk over water** | Home "5 Countries Served · Cross-Border Statutory Governance" card, Services panels 02 and 04, About roadmap item 04 |
| 7 | **Nidhi Menon portrait** (woman in a teal saree), fades in from a pale placeholder | About → Leadership Profiles |
| 8 | **"PS" monogram tile** — navy tile, "CHARTERED ACCOUNTANT · 20+ YEARS PRACTICE" | About → Leadership Profiles (Pooja Singhvi) |

---

## 4. Home Page (`/`)

### 4.1 Hero
Full-width night-skyline desk image (Image 1). The recording opens with the chatbot overlay and the hero headline/sub-copy was **not visible** in any frame, so confirm that text in the source code.

### 4.2 Trust bar (5 items with icons)

![Home Trust Stats](images/screens/03-home-trust-stats.jpg)
1. ICAI-qualified Chartered Accountants
2. Serving clients across **5** countries *(counts up from 4)*
3. Remote-first, pan-India team
4. NDA-protected engagements
5. Since **2014**

### 4.3 Sector marquee (auto-scrolling ticker)
Multi-Unit Retail & Pet Care · Diamond & Jewellery · Wealth Management · Cross-Border Tech · Aviation · Startups & Scaleups · Holding Companies · Specialty Manufacturing

### 4.4 Stats strip (count-up animation)
| Value | Label |
|---|---|
| 2014 | Year Founded |
| 5 | Countries Served |
| 40+ | Years CA & MBA Rigor |
| 100% | Remote since 2019 |

### 4.5 How We Work (dark heading band, 4 cards)

![Home How We Work](images/screens/04-home-how-we-work.jpg)
| # | Title | Copy |
|---|---|---|
| 01 | Senior Stewardship | Practising Chartered Accountants and MBA finance leaders directly steer every client mandate. |
| 02 | Enterprise Confidentiality | Encrypted VPN tunnels, hardware MFA, and segregated client ledger vaults under mutual NDAs. → *Security & Data Governance* |
| 03 | Remote-First Since 2019 | Pan-India Chartered Accountant and analyst network delivering seamless coverage across time zones. |
| 04 | Process Automation & MIS | Codified SOPs, cloud ERP migrations, and executive monthly reporting finalized on schedule. |

*Hover:* card turns lavender with a purple border and purple title.

### 4.6 Engagement Timeline — *Operating Cadence*

![Home Engagement Timeline](images/screens/05-home-engagement-timeline.jpg)
Sub-copy: *"From confidential diagnostic to predictable monthly closes and quarterly executive reviews."*
A horizontal line fills with colour as steps 01 → 04 activate on scroll.

| Step | When | Title | Description | Output |
|---|---|---|---|---|
| 01 | WEEK 1 | Discovery & Scoping | Partner-led review of entity structure, chart of accounts, compliance calendar, and reporting bottlenecks under mutual NDA. | Written scope matrix & SLA schedule |
| 02 | WEEKS 1–2 | Onboarding & Data Setup | VPN-secured access provisioning, ERP chart cleanup, statutory opening balance validation, and SOP documentation. | Segregated vault & reconciled opening base |
| 03 | MONTHLY | Monthly Close & MIS Cycle | Structured ledger close, bank and GSTR-2B reconciliations, AP/AR aging checks, and executive pack finalization. | Monthly MIS, cash forecast & GST snapshot |
| 04 | MONTHLY / QUARTERLY | Review & Advisory | Direct Virtual CFO variance review with leadership, auditor coordination, board pack readiness, and cash runway steering. | Partner review & rolling 13-week plan |

### 4.7 Value Trajectory — animated chart

![Home Value Trajectory](images/screens/06-home-value-trajectory.jpg)
- Eyebrow: VALUE TRAJECTORY
- Heading: **"Disciplined financial control reflected in equity growth."**
- Copy: *Indexed share-value performance across an undisclosed client engagement stabilized through rolling cash forecasting, MIS controls, and working capital discipline.*
- Note: 🔒 *Entity identity withheld under mutual NDA*
- Chart card: **UNDISCLOSED SHARE · INDEX BASE 100 (Q1–Q11)** · *Illustrative sample* → **Confidential Enterprise Equity Growth**
- Green line + gradient area chart; X-axis Q1–Q11, Y-axis ~110–250
- **Animation:** the line draws left-to-right while the green badge counts up from **+28.5%** to **+105.4%**
- **Hover tooltip** (example): *Q4 – Q5 · Index 145.6 · +45.6% vs Q1*, with a dashed vertical guide and a dot on the line

### 4.8 Financial Precision Across Domains — *Institutional Standards*

![Home Sectors](images/screens/07-home-sectors.jpg)
Link: **EXPLORE PRACTICE DIVISIONS →**

Three image cards (grey placeholder first, then image):
| Tag | Title | Image |
|---|---|---|
| CORPORATE ACCOUNTING | Balance Sheet & Ledger Rigor | Ledger books |
| VIRTUAL CFO | Treasury & Liquidity Analytics | Corridor |
| 5 COUNTRIES SERVED | Cross-Border Statutory Governance | Skyline at dusk |

Four sector tiles, each with **VIEW PRACTICE →**:
| # | Sector | Copy |
|---|---|---|
| 01 | Diamond & Jewellery | High-value inventory reconciliations and custom MIS across global trading desks. |
| 02 | Wealth Management | Multi-portfolio accounting, NAV tracking, and statutory reporting precision. |
| 03 | Aviation | Operating expense schedules, cross-border lease tracking, and cash flow. |
| 04 | Pet Care | Multi-unit store economics, payroll cadence, and working capital optimization. |

### 4.9 Testimonials — *Client Perspectives*
- Carousel with a counter (**04 / 05**), prev/next arrow buttons, a quote icon, and a segmented progress indicator that fills as slides auto-advance
- Testimonial seen (partial): *"…ERP governance. Having senior partners accessible without full-time CFO overhead has been decisive for our expansion."* — **Sandeep Kulkarni**, Director of Finance · Specialty Chemical Exports · tag **MANUFACTURING · GUJARAT**
- The other four slides scrolled past too quickly to read in full; copy them from the source

### 4.10 Scoping Diagnostic — *Find the Right Practice Match*

![Home Scoping Diagnostic](images/screens/08-home-scoping-diagnostic.jpg)
- Sub-copy: *"Answer four short scoping questions to see which Peritus primary and secondary practice fits your mandate."*
- Card with a progress bar (**STEP 1 OF 4 · ENTITIES — 25% complete**)
- Q1: **"How many legal entities or operating units require oversight?"** — *Select the structure that reflects your current group or operating footprint.*
  - **1 entity** — Single domestic company, LLP, or operating firm.
  - **2 to 5 entities** — Multi-unit business, holding structure, or Indian subsidiary.
  - **6+ entities** — Multi-jurisdiction group or multi-city consolidated operations.
- **← BACK** button · footer note: *Client-side diagnostic · No data stored*
- Questions 2–4 were not shown in the recording

### 4.11 FAQ — *Clarity on Scope, Onboarding & Governance*

![Home Faq](images/screens/09-home-faq.jpg)
Sub-copy: *"Practical answers about working with Peritus on Virtual CFO retainers, remote close cycles, and Indian statutory filings."*
Accordion with numbered rows; the open row turns lavender with a purple border.

1. What does Peritus deliver under a Virtual CFO engagement? — *Our Virtual CFO mandates combine structured monthly book closure, executive MIS packs, rolling 13-week cash-flow forecasts, working capital ratio tracking, board-ready commentary, and direct coordination with statutory auditors—led directly by Practising Chartered Accountants and MBA finance partners without full-time executive payroll overhead.*
2. How is the engagement model structured and priced?
3. How do you protect client financial data and confidentiality?
4. How does your 2019 remote-first model work across time zones?
5. Do you handle Indian GST, Income Tax, TDS, and ROC filings?
6. How long does onboarding typically take from scoping to first close?
7. Which accounting platforms and ERPs does Peritus support?

*(Answers for 2–7 were not opened in the recording.)*

### 4.12 Closing CTA band (dark)
**"Reach out to discuss how we can help you."** — *Speak directly with our senior partners about Virtual CFO governance, accounting, or advisory …* (text truncated in the recording). A thin purple line sits above the band.

---

## 5. About Us (`/about`)

### 5.1 Hero (dark)

![About Hero](images/screens/10-about-hero.jpg)
- ESTABLISHED 2014
- **Strategic Financial & Operational Partnership**
- *Bridging routine accounting and executive financial strategy for scaling enterprises worldwide.*
- Stats: **2014** Founded · **5** Countries · **40+ Yrs** Leadership
- Image: boardroom (Image 3)

### 5.2 Origin & Mission
**Client partners, never detached vendors.**
*Peritus integrates directly with core finance workflows—modernizing cloud ERP systems, codifying SOPs, and serving enterprises across 5 countries in Diamond & Jewellery, Wealth Management, Aviation, and Pet Care.*

| Tag | Value | Label |
|---|---|---|
| ORIGIN | 2014 | Established |
| REACH | 5 | Countries |
| RIGOR | 40+ Yrs | CA & MBA Experience |
| MODEL | 100% | Remote since 2019 |

### 5.3 Where We Work — *Global Service Footprint*

![About Where We Work](images/screens/11-about-where-we-work.jpg)
Sub-copy: *"Our pan-India CA/MBA delivery hub and active international client corridors."*
- Interactive **world map** (grey land, light grid, Natural Earth–style projection) with **zoom + / −** and **Reset** controls
- Legend: 🟣 **Delivery hub** · 🔵 **Active corridors**
- India is highlighted purple; the other served countries are highlighted blue, with **curved arcs and dots** drawn from India to each country
- **MARKETS SERVED — 5 Jurisdictions** list (hover/active row turns lavender):

| Country | Focus |
|---|---|
| India | Global Delivery Hub |
| United States | Cashflow & GAAP |
| Belgium | Diamond Ledger Close |
| United Arab Emirates | Multi-Entity MIS |
| South Africa | ERP & Reconciliations |

### 5.4 Strategic Journey & Architecture — *Practice Roadmap*

![About Roadmap](images/screens/12-about-roadmap.jpg)
Vertical purple timeline; cards and images alternate left/right, and a diamond marker moves down the line as you scroll.

| # | Tag | Title | Copy | Bullets | Link |
|---|---|---|---|---|---|
| 01 | 2014 · FOUNDATION | Embedded Financial Partner | Built to act as hands-on financial advisors embedded directly inside scaling enterprises. | Eliminated monthly closing bottlenecks · Senior leadership active in every account | — |
| 02 | FRACTIONAL CFO | Virtual CFO & Strategic MIS | Executive CFO forecasting, cash flow visibility, and audit finalization without full-time overhead. | 13-week rolling cash & liquidity forecasts · Custom KPI dashboards & auditor liaison | CFO SERVICES → |
| 03 | 2019 · REMOTE FIRST | Distributed National Talent | *(description not captured)* | Pan-India recruitment without relocation barriers · Seamless multi-time-zone 24/7 continuity | REMOTE CULTURE → |
| 04 | GLOBAL FOOTPRINT | Trusted Across 5 Countries | Multi-currency accounting across Diamond & Jewellery, Aviation, Wealth Management, and Pet Care. | High-value inventory & multi-portfolio NAV tracking · Cross-border compliance & unit economics | PRACTICE AREAS → |
| 05 | ENTERPRISE SECURITY | Multi-Tenant Data Isolation | Four-layer security protocol protecting every ledger, payroll run, and financial portal. | Dedicated encrypted VPNs & hardware MFA · Strict tenant segregation with continuous monitoring | SECURITY & GOVERNANCE → |
| 06 | SENIOR STEWARDSHIP | 40+ Years Leadership Rigor | Every engagement steered by Nidhi Menon (MBA Finance) and Pooja Singhvi (Practising CA, MBA). | Direct founder oversight across domestic & global mandates · Tailored financial controls for rapid growth | SCHEDULE CALL → |

### 5.5 Principles of Pride — *Values & Standards*

![About Values](images/screens/13-about-values.jpg)
Sub-copy: *"Six operating standards governing every accounting close, review, and client relationship."*
(Hovering a cell turns it lavender and draws a purple underline.)

| # | Tag | Title | Copy |
|---|---|---|---|
| 01 | EXECUTION | Striving for Excellence | Immaculate financial precision across every engagement. |
| 02 | CLARITY | Transparent Dealings | Clear reporting, disclosures, and predictable fee structures. |
| 03 | INTEGRITY | Uncompromising Ethics | Strict confidentiality and statutory integrity. |
| 04 | FORESIGHT | Surpassing Expectations | Proactively identifying bottlenecks before they impact decisions. |
| 05 | RIGOR | Continuous Improvement | Structured operational reviews and candid client feedback. |
| 06 | ALIGNMENT | Shared Vision | Aligning our CFO teams directly with your enterprise trajectory. |

### 5.6 Leadership Profiles — *Executive Governance*

![About Leadership](images/screens/14-about-leadership.jpg)
An org-chart style layout: a navy pill **"SENIOR PARTNERS · 40+ YRS COMBINED"** with curved connector lines down to two cards. Each card has a **DETAILS ▾** expander; the hovered card gets a purple border and purple name.

| | Nidhi Menon | Pooja Singhvi |
|---|---|---|
| Role | **Founder & Managing Leader** | **Chief Advisor & Consultant** |
| Credentials | MBA (Finance) · Master's in Advance Accounts & Taxation | Practising Chartered Accountant · MBA (Finance) |
| Visual | Portrait photo (fades in) | "PS" monogram — CHARTERED ACCOUNTANT · 20+ YEARS PRACTICE |

---

## 6. Services (`/services`)

### 6.1 Hero (dark)

![Services Hero](images/screens/15-services-hero.jpg)
- PRACTICE DIVISIONS
- **Precision Financial Architecture & Advisory**
- *Virtual CFO governance, daily accounting, process consultancy, and Indian statutory tax & MCA compliance.*
- Button: **TAKE PRACTICE FINDER QUIZ →**
- Stats: **4** Divisions · **9** Workflows · **100%** Audit Ready
- Image: analytics monitor (Image 2)

### 6.2 Core Practice Areas — *Precision Financial Architecture*

![Services Practice Panels](images/screens/16-services-practice-panels.jpg)
Sub-copy: *"Hover over any column to reveal the practice scope, or click to explore details."*
Four tall image columns numbered **01–04**. On hover the column **expands horizontally** and reveals a title, a subtitle and an ↗ arrow; the others compress.
- **02 — Business Consultancy & SOPs** · *Process Optimization & Workflow Architecture*
- **04 — Entity Formation & Corporate Services** · *MCA Compliance & Secretarial Governance*
- 01 (Accounting Services) and 03 (Tax Services) use the charts and ledger images; their hover captions were not shown in the recording.

### 6.3 Division filter tabs
**All Divisions (4)** · **Global** · **India Statutory**

### 6.4 The four practice divisions

![Services Division Card](images/screens/17-services-division-card.jpg)
Each is a wide card with a description, **FULL SCOPE ↗** and **Enquire →** links, a **CORE SCOPE** bullet list, and a **KEY DELIVERABLES** box with purple check icons. The hovered card gets a lavender glow and purple title.

#### 01 · Accounting Services (Virtual CFO)
*Comprehensive fractional CFO leadership, end-to-end transaction processing, management reporting, and treasury forecasting tailored for scaling enterprises across borders.*

**Core scope**
- Book-keeping and Accounting Services adhering to international standards
- Setting up / reviewing chart of accounts with multi-currency mappings
- Accounts Payable and Accounts Receivable management & aging tracking
- Bank and currency reconciliations across international accounts
- Ratio Analysis and business specific MIS designing & preparation
- Preparation and finalization of financial statements with statutory auditors

**Key deliverables**
- General Ledger & Clean Multi-Currency Chart of Accounts
- Weekly AP/AR Aging Schedules & Discrepancy Tracking
- Monthly Executive MIS Pack & Variance Analysis
- Direct Statutory Auditor Liaison & Trial Balance Finalization
- Rolling Cash Flow Projections & Working Capital Models

#### 02 · Business Consultancy & SOPs
*Diagnostic evaluations of corporate back-office processes, technology transitions, automated workflow architecture, and airtight standard operating procedures to eliminate overhead.*

**Core scope**
- Comprehensive review of processes and recommendations on workflow automation
- Diagnostic review and system optimization for existing or migrating ERP systems
- Codifying lean, audit-ready Standard Operating Procedures (SOPs)
- Designing ongoing executive monitoring frameworks like MIS / Performance metrics
- Overhead rationalization, vendor contract audits, and cost optimization reviews
- Internal control matrices to prevent leaks, reconciliation gaps, and discrepancies

**Key deliverables**
- End-to-End Codified Standard Operating Procedures (SOP Manuals)
- ERP Architecture & Workflow Automation Blueprint
- Continuous Operational Monitoring KPI Scorecards
- Cost Rationalization Diagnostic & Action Roadmap

#### 03 · Tax Services & Statutory Filings
*Statutory Indian tax planning, GST filings, corporate return submissions, withholding assessments, and tax compliance representation led by qualified Chartered Accountants.*

**Core scope**
- GST Return Filing (GSTR-1, GSTR-3B, GSTR-9/9C) and ongoing advisory
- Corporate & Personal Income Tax Return Filing & Advance Tax Calculations
- TDS / TCS Compliance, quarterly return filings & Form 16/16A certificate generation
- Statutory Assessment Support, notice drafting & representation before tax authorities
- Corporate Tax Structuring, cross-border withholding tax & transfer pricing compliance
- Input Tax Credit (ITC) reconciliation and vendor default follow-up

**Key deliverables**
- Monthly/Quarterly GST Returns with 100% On-Time Filing Record
- Corporate Income Tax Returns & Advance Tax Schedules
- Quarterly TDS Reconciliation & Certificate Issuance
- Tax Audit Clearance Representation & Assessment Documentation

*Disclaimer: General information only: regulatory timelines and tax or ROC compliance outcomes depend on entity facts and statutory provisions, and do not constitute formal legal or tax advice.*

#### 04 · Entity Formation & Corporate Services
*Full-lifecycle incorporation and secretarial maintenance across Private Limited entities, LLPs, Section 8 companies, and joint ventures under the Indian Companies Act.*

**Core scope**
- Formation of Private and Public Ltd companies, LLPs, Section 8 entities
- ROC Filings and Statutory MCA Documentation (Annual AOC-4, MGT-7)
- Drafting Board Resolutions, minutes & Annual General Meeting notices
- Maintenance of Statutory Registers & share transfer/allotment formalities
- Director identification (DIN), Digital Signature Certificates (DSC) & name reservation
- Corporate dissolution, striking off, and secretarial audit compliance

**Key deliverables**
- Certificate of Incorporation, PAN, TAN & DIN Issuance
- Annual ROC Returns (AOC-4, MGT-7) & Statutory Filings
- Statutory Registers and Share Certificate Certification
- Fast-Track Name Reservation & Trademark Interfacing

*(Same general-information disclaimer shown under this card.)*

### 6.5 Granular Workflows — *Execution Cadence*

![Services Workflows](images/screens/18-services-workflows.jpg)
Sub-copy: *"Nine core operational disciplines executed consistently across every active mandate."* A 3×3 grid; hovered cell turns lavender with a purple title and underline.

| # | Category | Workflow | Copy |
|---|---|---|---|
| 01 | ACCOUNTING | Daily Bookkeeping | General ledger maintenance and international chart structuring. |
| 02 | ACCOUNTING | AP & AR Management | Invoice validation, aging schedules, and discrepancy tracking. |
| 03 | ACCOUNTING | Bank Reconciliations | Multi-currency account, payment gateway, and credit reconciliations. |
| 04 | ACCOUNTING | Statement Finalization | Audit-ready P&L, balance sheet, and cash flow preparation. |
| 05 | VIRTUAL CFO | Executive MIS & Ratios | Custom KPI dashboards, liquidity tracking, and working capital metrics. |
| 06 | VIRTUAL CFO | Cash Flow Forecasting | Rolling 13-week cash projections and OPEX variance models. |
| 07 | OPERATIONS | Payroll Processing | Monthly disbursement runs and PF, ESI, and TDS withholdings. |
| 08 | CONSULTANCY | ERP & Process Review | Diagnostic workflow audits and ERP migration roadmaps. |
| 09 | CONSULTANCY | SOP Codification | Standard operating procedures and quality monitoring scorecards. |

### 6.6 From Books to Board Pack — *Reporting Progression*

![Services Board Pack](images/screens/19-services-board-pack.jpg)
Sub-copy: *"How unstructured transaction feeds transform into reconciled schedules, live MIS telemetry, and partner-reviewed board materials."*
Left: four selectable stage cards. Right: a **live preview panel** (02/04 → 04/04) that changes with the selected stage.

| Stage | Title | Copy |
|---|---|---|
| 01 | Raw Ledgers & Bank Feeds | Invoices, receipts, payroll runs, and multi-currency bank statements captured systematically. |
| 02 | Reconciled Books & Tie-Outs | Zero unexplained suspense balances across multi-currency accounts, AP/AR aging, and GSTR-2B. |
| 03 | Executive MIS Dashboard | Departmental P&L, margin bridges, working capital ratios, and 13-week rolling cash runway. |
| 04 | Partner-Reviewed Board Pack | Variance commentary, auditor-ready schedules, and strategic recommendations ready for leadership. |

**Preview panel — Stage 03 (Executive MIS Dashboard, 03/04):** Gross Margin **41.2%** · Working Cap **+₹46L** · Cash Runway **19 Wks**. *"Structured metrics give founders forward-looking unit economics and early warnings on burn, DSO drift, or vendor cost creep."* CLOSE SLA: By Day 5 Monthly · HORIZON: 13-Week Rolling.

**Preview panel — Stage 04 (Partner-Reviewed Board Pack, 04/04):** EXECUTIVE SUMMARY NOTE — *"Operating cash conversion improved 14% following vendor credit realignment; recommend deploying ₹25L surplus to treasury reserve."* Reviewed by: Partner CA & Virtual CFO Lead · **Board Ready**. *Senior leadership walks founders and boards through liquidity options, tax readiness, and operational SOP improvements.* SIGN-OFF: CA & MBA Partner · READINESS: Audit & Board Ready.

### 6.7 CTA band (dark)
**Need a tailored financial retainer?** — *Combine Virtual CFO governance, bookkeeping, and statutory compliance in one engagement.* — **REQUEST CONSULTATION →**

---

## 7. Life at Peritus (`/life-at-peritus`)

### 7.1 Hero (dark)

![Life Hero](images/screens/20-life-hero.jpg)
- DISTRIBUTED KNOWLEDGE PRACTICE
- **Life @ Peritus**
- *100% remote since 2019—combining professional autonomy, pan-India talent, and institutional data security.*
- Stats: **2019** WFH Pioneered · **100%** Remote Model · **4 Layers** Security
- Image: corridor (Image 4)

### 7.2 Our Working Model
OUR WORKING MODEL — **Hiring top finance talent nationwide—without relocation.**
*Operating fully remotely since 2019, our team of Chartered Accountants, MBAs, and analysts delivers continuous coverage across time zones from across India.* — **EXPLORE CAREERS →** · Image: skyline desk (Image 1)

### 7.3 How Our Team Thrives — *Culture & Infrastructure*
Sub-copy: *"Pan-India flexibility paired with structured cloud workflows and partner mentorship."*

| # | Tag | Title | Copy |
|---|---|---|---|
| 01 | AUTONOMY | Work-Life Balance | Zero commute hours—work from any city in India with clear ownership and flexible hours. |
| 02 | TECHNOLOGY | Modern Cloud ERPs | Direct execution across cloud accounting suites, MIS models, and automated reporting tools. |
| 03 | MENTORSHIP | CA & MBA Guidance | Collaborate directly with founders Nidhi Menon and Pooja Singhvi on global retainers. |

### 7.4 Security & Data Isolation Architecture — *Four-Layer Defense*

![Life Security](images/screens/21-life-security.jpg)
| Layer | Title | Copy |
|---|---|---|
| 01 | Encrypted VPNs | End-to-end tunnel encryption safeguarding all client ledgers. |
| 02 | Hardware MFA | Mandatory multi-factor verification across all financial portals. |
| 03 | Segregated Tenants | Strict partition isolation with zero data co-mingling. |
| 04 | Continuous Audits | Automated compliance logs protecting multi-country accounts. |

### 7.5 CTA band (dark)
**Build your career from anywhere in India.** — *We welcome applications from Chartered Accountants, MBAs, and financial analysts.* — **APPLY ONLINE →**

---

## 8. Careers (`/careers`)

### 8.1 Hero (dark)

![Careers Hero](images/screens/23-careers-hero.jpg)
- REMOTE-FIRST PRACTICE
- **Careers at Peritus**
- *Virtual CFO governance, corporate accounting, and multi-currency reconciliations—100% remote from anywhere in India.*
- Stats: **100%** Remote First *(counts up from 97%)* · **Pan-India** Hiring Reach · **Direct** CA Mentorship
- Image: skyline desk (Image 1)

### 8.2 Talent Philosophy
**Nationwide opportunity, zero relocation.**
*Remote-first since 2019. We invite CAs, MBAs (Finance), Semi-Qualified CAs, and analysts to apply.*

Perks list (with icons):
- **100% Remote From Day One** — Work from any city with full flexibility.
- **Diverse Global Sectors** — Diamond & Jewellery, Aviation, Wealth, and Pet Care.
- **Enterprise Security** — Encrypted VPNs, MFA, and cloud ERP suites.
- **Official Hiring Mailbox** — Dispatched directly to aviksinghvi09@gmail.com

### 8.3 Job Application form — *Official Candidate Submission*

![Careers Form](images/screens/24-careers-form.jpg)
Live progress indicator: **0 / 9 fields complete (0%)** with a progress bar and three steps: **1. Identity & Contact · 2. Location & Profile · 3. Qualifications**

| Field | Placeholder / type |
|---|---|
| Name | "Your full legal name" |
| Email | "you@domain.com" |
| Phone | "Phone number (country code & spaces …)" |
| Country | Select country (dropdown) |
| Gender | Select gender (dropdown) |
| Highest Qualification | "e.g., CA, MBA (Finance), M.Com, B.Com, CMA" |
| Years of Experience | "e.g. 5 Years / Fresher" |
| Latest CTC | "e.g. 10 LPA / Fresher" |
| Notice Period | "e.g. 30 Days / Immediate" |

*(The submit button and any consent text were not captured.)*

---

## 9. Contact (`/contact`)

### 9.1 Hero (dark)

![Contact Hero](images/screens/25-contact-hero.jpg)
- **Reach out to discuss how we can help you**
- *Connect directly with our senior partners to discuss accounting, Virtual CFO, or advisory needs.*
- Stats: **24h** Response · **Mutual** NDA Protected · **Direct** Partner Access
- Image: boardroom (Image 3)

### 9.2 Direct Partner Access
**Peritus Business Solutions**
- PARTNER INBOX: aviksinghvi09@gmail.com
- DIRECT TELEPHONE: +91 95101 11608
- 🕒 Scoping call scheduled within 24 business hours
- Advising enterprises across 5 countries.
- Confidential under mutual non-disclosure covenants.
- *(One further list item above these was not captured.)*

### 9.3 Client Enquiry form — *Requirement Scoping Form*

![Contact Form](images/screens/26-contact-form.jpg)
Progress indicator **0 / 5 fields complete (0%)** with steps **1. Identity · 2. Contact Details · 3. Requirements**

| Field | Placeholder / helper |
|---|---|
| Full Name | "Your full name" |
| Country | Select country (dropdown) |
| Business Email | "you@company.com" |
| Phone | "Phone number (country code & spaces …)" |
| Helper text | "Provide at least one contact method — Business Email or Phone" |
| Describe the main challenge you're currently facing | "Detail the operational friction, delayed reporting cycle, or compliance requirements you need solved…" |
| What does the ideal solution look like? | "e.g., Books closed by 3rd of every month, automated GST reconciliation, fractional CFO advisor for board reviews…" |

---

## 10. Animations & Interactions Summary

| Where | Behaviour |
|---|---|
| Trust bar / stats | **Count-up numbers** (countries 4→5, years 39+→40+, remote 98%→100%, careers 97%→100%) |
| Sector ticker | Continuous horizontal **marquee** |
| Cards (How We Work, workflows, values, divisions) | **Hover highlight:** lavender fill, purple border/title, purple underline |
| Engagement Timeline | Connector line **fills as you scroll**, steps activate in order |
| Value Trajectory chart | Line **draws in**, area gradient fades, badge counts +28.5% → +105.4%; **hover tooltip** with dashed guide |
| Image cards | **Skeleton placeholder → image fade-in** |
| Testimonials | Auto-advancing carousel with segmented progress bar, prev/next buttons, counter |
| Scoping diagnostic | Multi-step quiz with progress bar and Back button (client-side only) |
| FAQ | Accordion open/close with lavender active state |
| World map | Zoom +/−, Reset, **animated arcs/dots** from India; list rows highlight |
| About roadmap | Timeline **diamond marker follows scroll**; cards/images alternate sides |
| Leadership | Org-chart connectors; photo fades in; hover border/name colour |
| Services panels | **Hover-expand accordion columns** with title reveal |
| Reporting progression | Selecting a stage swaps the live preview panel (02/04…04/04) |
| Navbar | Active-page underline; **Services dropdown**; sticky on scroll; links show URL in status bar |
| Theme | **Midnight ⇄ Light** toggle |
| Chatbot | Opens as a floating panel; typing dots "Researching answer…"; Stop/Send states; scrollable replies with link chips |
| Forms | Live **"x / N fields complete (%)"** progress with step labels |
| Section dividers | Thin lines with a purple accent line above dark CTA bands |

---

## 11. Content Gaps (not visible in the recording)

Check these directly in the source/live site before finalising:

1. Home hero headline, sub-copy and any hero buttons (the recording opens with the chatbot covering the area)
2. Full text of all five testimonials (only #04 is partly legible)
3. Scoping diagnostic questions 2–4 and the result screen
4. FAQ answers 02–07
5. Hover captions for Services panels 01 and 03; "Distributed National Talent" description on About
6. Leadership "DETAILS" expanded content for both partners
7. Careers/Contact form submit buttons, validation messages and success states
8. Search results behaviour, and the Privacy / Terms / Security / Cookie pages
9. Dark-mode appearance of pages other than the Contact page (the toggle was used once at the end)

---

## 12. Tech & Deployment Notes

- Built in **Google AI Studio** (dev preview served from `*.asia-east1.run.app`)
- Deployed from a **GitHub** repo to **Render** → `peritus-official.onrender.com`
- **Gemini** powers the AI assistant (`GEMINI_API_KEY` env var)
- **Resend** sends email for the Contact and Careers forms
- World map sourced from **Natural Earth** data with dots/arcs for served countries
