---
title: Boss of AI Launch & Rollout Sprint Plan (Target Rollout: 2026-12-10)
window: 2026-12-02 to 2026-12-10
owner: Dr. Sanjay Chitnis
status: active-draft-for-review
---

# Boss of AI — Launch & Rollout Sprint Plan (Dec 2 – Dec 10, 2026)

> **Objective:** Take `bossofai.org` and the Boss of AI federated project ecosystem from internal build/drafting to a **clean, safe, public rollout by Thursday, December 10, 2026**—covering **development hardening**, **rollout & starting operations**, and **two launch talks/workshops (1 Premier Institution + 1 Hyderabad)**.

---

## 1. Sprint Tracks & Scope

| Track | Core Goal by Dec 10 | Key Anchors in Repo |
|---|---|---|
| **A. Development & Security Hardening** | Production-safe `bossofai.org` (`web/`, Supabase RLS, OAuth, DPDP notice) + verified repo links | [`.private/technical-ops-runbook.md`](../.private/technical-ops-runbook.md), [`supabase/schema.sql`](../supabase/schema.sql), [`web/`](../web/) |
| **B. Governance, Lifecycle & Starting** | Lock initial `project0bossofai` & `project3prodigym` review gates; open federated collaborative repos + `/join` intake | [`projects/README.md`](../projects/README.md), [`GETTING-STARTED.md`](../GETTING-STARTED.md), [`docs/operational_playbook.md`](../docs/operational_playbook.md) |
| **C. Rollout, Outreach & Cohort Starting** | Publish launch announcement, send reviewed outreach emails, open Cohort 1 / open-invitation quests & WhatsApp flow | [`outreach/drafts/`](../outreach/drafts/), [`outreach/outreach_plan.md`](../outreach/outreach_plan.md) |
| **D. Proposed Talks & Workshops** | Deliver/schedule **1 Premier Institution** talk/workshop + **1 Hyderabad** talk/workshop as launch catalysts | Section 3 below |

---

## 2. Development & Rollout Backlog (Dec 2 – Dec 10)

### Epic A: Development, Auth & Security Hardening (P0 Before Public Traffic)
| ID | Task | Acceptance Criteria | Owner | Target Date |
|---|---|---|---|---|
| **DEV-1** | **Fix Supabase RLS policies** (per `.private/technical-ops-runbook.md` §4.2) | `public.users` does not expose raw emails to anonymous reads; `public.audience_inquiries` & `broadcast_subscribers` `SELECT` restricted to `admin` / service-role; `public.projects` `UPDATE` scoped to owner/admin. | Sanjay + Agent | Dec 3 |
| **DEV-2** | **Google & GitHub OAuth to Production** | Google Cloud OAuth consent screen moved from *Testing* -> *In Production* (`openid`, `email`, `profile` only); GitHub OAuth App configured; redirect URLs verified for `bossofai.org` and `www.bossofai.org`. | Sanjay | Dec 4 |
| **DEV-3** | **DPDP Consent & 18+ Gate on `/join`** | Visible Privacy Notice + explicit consent checkbox on `/join` (`web/src/pages/Join.tsx`); `D-009` 18+ rule enforced before any minor/school outreach; deletion route (`info@bossofai.org`) documented on `/safety`. | Agent + Sanjay review | Dec 4 |
| **DEV-4** | **Web Asset & Build Hygiene** | Audit oversized static files (e.g., ~10 MB `web/public/stayclambuildartifacts.png` noted in runbook); run `./build.sh` (`web/`, `aihub/`, `learning-hub/`) with 0 build errors; verify live Vercel deploy on desktop & mobile. | Agent + Sanjay | Dec 5 |
| **DEV-5** | **Sync Open Collaborative Showcase** | Ensure [`projects/README.md`](../projects/README.md) cleanly exposes open collaborative repos & `/ideas` invitations while keeping private IP (`srujana-boss`, `srujana-memory`, private research) separate. | Agent + Sanjay | Dec 3 |

### Epic B: Rollout & Starting Operations (Cohort 1 & Contributors)
| ID | Task | Acceptance Criteria | Owner | Target Date |
|---|---|---|---|---|
| **ROLL-1** | **Send Wave-1 Outreach Emails** | Review and send drafted invites in [`outreach/drafts/`](../outreach/drafts/) (`manjul-krishna-gupta`, `krvs-raja-subramanian`, `rinka-singh`; resolve `siva-padhy` profile) to recruit initial independent reviewers (`D-002`, `D-008`) & Gurus. | Sanjay | Dec 3–4 |
| **ROLL-2** | **Activate Manual-First Starting Kit** | Verify end-to-end starting flow: `bossofai.org` -> `/quests` or `/ideas` or `/join` -> WhatsApp community QR + [`GETTING-STARTED.md`](../GETTING-STARTED.md) + Google Sheet/GitHub issue tracker ([`docs/operational_playbook.md`](../docs/operational_playbook.md)). | Sanjay + Agent | Dec 6 |
| **ROLL-3** | **Project 0 & PROdiGYM Light Gate** | Resolve `project0bossofai` open defaults (`D-005`..`D-008`) and run Light verification loop on `project3prodigym/2_spec.md` (or confirm Phase 1 Cohort 1 scope as manual-first quests). | Sanjay + Reviewer | Dec 7 |
| **ROLL-4** | **Dec 10 Public Launch Post & Open Call** | Publish LinkedIn/community launch announcement pointing to `https://bossofai.org`, `/ideas`, `/quests`, and `github.com/sanchitnis/bossofai`, plus live demo recording/deck. | Sanjay | Dec 10 |

---

## 3. Proposed Talks & Workshops (Launch Catalysts)

> **Note:** Specific host institutions/venues below are marked **`[PROPOSED]`** until confirmed by Sanjay. No unconfirmed talk is represented externally as booked.

### Event 1 `[PROPOSED]`: Premier Institution Talk / Hands-On Workshop (Bengaluru / National)
- **Candidate Venues `[PROPOSED]`:** **IISc Bengaluru** / **BITS Pilani (or Bengaluru campus)** / **IIT** / **RV University** (leveraging existing alumni & faculty links such as IISc, BITS Pilani, RVU, REVA).
- **Target Window:** **Dec 6 – Dec 10, 2026** (or kickoff session scheduled during launch week).
- **Working Title:** *"Becoming the Boss of AI: Spec-First & Human-Expert-in-the-Loop Workflows for Research, Teaching, and AI Engineering"*
- **Recommended Format (60 min talk OR 90 min workshop):**
  1. **The Shift (15 min):** Abundant Intelligence & the Verification Bottleneck (why prompting alone fails without specs, evals, and human judgment).
  2. **The Architecture (20 min):** T.R.A.C.K. for Faculty & Srujana Pathway for Learners — turning courses, capstones, and research into verifiable repos.
  3. **Live Walkthrough (25 min):** Live demo on `bossofai.org` + multi-agent Mode 1/Mode 2 review loop (`0_context` -> `2_spec` -> `4_review`).
  4. **Workshop Hands-On Extension (+30 min, if 90 min):** Attendees pick a quest/idea on `bossofai.org/ideas` or `/quests`, draft a 1-page `1_intent.md` with an AI agent, and red-team one AI claim.
- **Pre-Event Deliverables (Ready by Dec 6):**
  - 12-slide Orbit-Crown deck (derived from `strategy/one_pager.md` & `intent.md`),
  - Live demo checklist + fallback offline screenshots,
  - QR code linking directly to `https://bossofai.org/join`.

### Event 2 `[PROPOSED]`: Hyderabad Ecosystem Talk / Workshop
- **Candidate Venues / Hosts `[PROPOSED]`:** **IIIT-Hyderabad** / **IIT-Hyderabad** / **ISB** / **T-Hub** / Hyderabad AI & university engineering network.
- **Target Window:** **Dec 8 – Dec 10, 2026** (or confirmed Dec rollout week slot).
- **Working Title:** *"From AI Users to AI Orchestrators: Building AI-Native Ventures, Forward Deployed Engineers, and Campus Living Labs"*
- **Recommended Format (60–90 min interactive session):**
  1. **Why Now (15 min):** Vanishing routine entry-level roles vs. rising demand for AI engineers, FDEs (`ai-transformation`), and domain problem-framers.
  2. **The Srujana + PROdiGYM Model (20 min):** Challenge-based progression leading to self-development, open portfolios, research IP, and venture spin-offs.
  3. **Live Demo & Case Examples (20 min):** Show live federated projects (`bossofai.org`, `nyayaroh`, `WeatherAgri`, `paper-reading`) and how a student/faculty squad starts a repo in 10 minutes.
  4. **Hyderabad Nodal Hub & Industry Clinic Call (15 min):** Onboard 1 Hyderabad Institutional Nodal Hub (1 Sponsor + 4 SPOCs) and solicit 2–3 local industry/civic problem statements.
- **Pre-Event Deliverables (Ready by Dec 7):**
  - Tailored Hyderabad intro + industry/FDE problem-statement intake link (`/join?role=institutions`),
  - One-page Nodal Hub & Mentor brief for faculty/CTO attendees.

---

## 4. Day-by-Day Rollout Timeline (Dec 2 – Dec 10, 2026)

| Date | Focus | Concrete Outputs |
|---|---|---|
| **Tue, Dec 2** | **Plan & Portfolio Lock** | Sprint plan committed; `srujana-boss` key-project & playbook reorganization pushed; collaborative vs. archive repo list finalized. |
| **Wed, Dec 3** | **Security & Outreach Wave 1** | Fix Supabase RLS (`DEV-1`); finalize & send outreach emails (`ROLL-1`) + pitch **Premier Institution** & **Hyderabad** talk/workshop invites (`[PROPOSED]`). |
| **Thu, Dec 4** | **Auth, Consent & Privacy** | Google/GitHub OAuth in Production (`DEV-2`); DPDP notice + consent on `/join` (`DEV-3`); verify `vercel.json` / `build.sh`. |
| **Fri, Dec 5** | **Web Polish & Demo Deck** | Clean oversized static assets (`DEV-4`); build 12-slide launch talk/workshop deck + live demo script. |
| **Sat, Dec 6** | **Starting Funnel Dry-Run** | End-to-end test of `/join`, `/quests`, `/ideas`, WhatsApp onboarding, and first-repo starter (`ROLL-2`); Premier Institution session window. |
| **Sun, Dec 7** | **Governance Gate & Prep** | Light review check on `project0bossofai` / `project3prodigym` (`ROLL-3`); finalize Hyderabad workshop demo & Nodal Hub one-pager. |
| **Mon, Dec 8** | **Hyderabad Talk / Rehearsal** | Execute or confirm Hyderabad talk/workshop; capture attendee `/join` sign-ups and problem statements. |
| **Tue, Dec 9** | **Go / No-Go Freeze** | Production smoke test (desktop + mobile, auth, RLS, links); prepare Dec 10 launch post & Cohort 1 welcome note. |
| **Wed, Dec 10** | **Official Rollout Day** | Public launch announcement (`ROLL-4`), Premier/Hyderabad follow-ups, Cohort 1 kickoff & Week-1 retro logged in `planning/standups_and_contributions.md`. |

---

## 5. Dec 10 Go / No-Go Definition of Done

Rollout proceeds on **Dec 10** only if all five gates are green:
1. **Security & Privacy:** Supabase RLS tightened (`DEV-1`), Google OAuth in Production (`DEV-2`), `/join` consent + 18+ rule live (`DEV-3`).
2. **Working Funnel:** A new student, faculty member, or mentor can visit `bossofai.org`, pick a role/quest/project, and complete `/join` + WhatsApp/GitHub onboarding with zero broken links.
3. **Honest Claims:** `/evidence` and `projects/README.md` only represent verified real work; `[PROPOSED]` ideas and unconfirmed talks are labeled accurately.
4. **Independent Reviewers Engaged:** At least 2 external reviewer/advisor outreach conversations active (`ROLL-1`).
5. **Talk/Workshop Assets Ready:** Shared deck, live demo script, and follow-up `/join` QR ready for both the Premier Institution and Hyderabad sessions.
