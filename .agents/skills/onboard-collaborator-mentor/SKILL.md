---
name: onboard-collaborator-mentor
description: >-
  Onboard an individual or organization as a collaborator, mentor/Guru, independent expert reviewer, or institutional/industry partner for Boss of AI (bossofai.org). Use whenever the user shares a LinkedIn profile, website, research paper, CV, or notes about a person or organization and asks to onboard them, suggest existing projects they can join, propose new collaborative projects with AI agents, or draft outreach emails for human review.
---

# Onboard Collaborator / Mentor Skill

This skill converts unstructured profile inputs (LinkedIn pages, personal or institutional websites, research articles, CVs, GitHub profiles, or conversation notes) into:
1. A **grounded collaborator/organization dossier**,
2. **Ranked matches to existing Boss of AI & federated GitHub projects**,
3. **1–2 concrete new joint project proposals** (human experts + AI agents under HEITL), and
4. **Draft outreach email(s)** ready for human review before sending.

> **Core Governance**: Read [`AGENTS.md`](../../../AGENTS.md), [`projects/README.md`](../../../projects/README.md), and [`projects/PORTFOLIO_STRATEGY_AND_STATUS.md`](../../../projects/PORTFOLIO_STRATEGY_AND_STATUS.md) cold before making recommendations. Never send emails autonomously, never invent unverified profile facts or email addresses, and never add unconfirmed people as active mentors in `data/mentors.json` or `data/collaborators.json`.

---

## Step 1: Ingest & Synthesize the Profile

Analyze everything the user provided (pasted LinkedIn text/PDF, URLs, attached papers, website copy, or brief notes). If URLs are provided and accessible via web search/fetch, inspect them; if gated or unavailable, state plainly what could not be accessed.

Extract and structure:
1. **Identity & Type**: Name, `Individual` vs `Organization`, current title/role, primary affiliation, location/timezone (only if stated).
2. **Verified Domain Strengths & Track Record**: Key research themes, built products, pedagogical/institutional leadership, publications, open-source work, or industry capabilities — each anchored to the exact source provided.
3. **Boss of AI Alignment**:
   - **T.R.A.C.K. Pillar(s)**: `T` (Teaching/Learning), `R` (Research/Innovation/Venture), `A` (Advising/Guru/Admin), `C` (Community Transformation), `K` (Kaizen).
   - **Srujana Pathway Stage(s)**: Stage 1 (Foundations), Stage 2 (Internships/Applied), Stage 3 (Deep Inquiry/R&D), Stage 4 (Venture/Enterprise).
4. **Candidate Collaboration Role(s)**:
   - **Mentor / Guru**: Guides PROdiGYM learners or student research teams Socratically (`GURU IS NOT A LECTURER`).
   - **Independent Expert Reviewer / Mode 2 Panelist**: Serves at Stage 4 / Heavy verification gates (high priority for resolving single-human-gate risk in `project0bossofai`, `project1aigurukul`, `project3prodigym`, `nyayaroh`, `ai-transformation`).
   - **Co-Investigator / Research Collaborator**: Co-authors papers, designs benchmarks, or validates methodology.
   - **Builder / Technical Co-Creator**: Contributes code, agent skills, or engineering leadership to an open repo.
   - **Institutional Nodal Hub Partner** (University/College): 1 Executive Sponsor + 4 SPOCs (2 Faculty + 2 Student).
   - **Industry / Consulting / Co-Op Partner** (Corporate/Startup): Submits real-world problem statements, sponsors paid Co-Ops, or engages via `ai-transformation` / FDE enablement.
   - **Policy / Grant / Compute Liaison**: Connects to DST, MeitY, NITI Aayog, BIRAC, iDEX, CSR, or cloud/AI compute grants.
5. **Gaps & Verification Needed**: List missing details explicitly (e.g., email address, availability, conflict-of-interest status, willingness for public attribution).

---

## Step 2: Match Against Existing Projects

Read [`projects/README.md`](../../../projects/README.md) and [`projects/PORTFOLIO_STRATEGY_AND_STATUS.md`](../../../projects/PORTFOLIO_STRATEGY_AND_STATUS.md) to review all active internal Boss of AI projects (`projects/project*`) and federated GitHub repositories (`../<repo>`).

Select **2 to 4 best-fit existing projects** (do not force weak matches). For each match, specify:
- **Project / Repo** (with exact path and GitHub URL from the registry)
- **Current Stage & Open Need** (e.g., awaiting Stage 2 spec review, Stage 4 Heavy panel reviewer, clinical/legal validation, dataset curation, institutional pilot)
- **Why This Collaborator / Org Fits** (tie directly to evidence from Step 1)
- **Human + AI Agent Division of Work** (what the collaborator/mentor brings vs. what AI agents handle under Mode 1 / Mode 2 HEITL)
- **Concrete Entry Task** (something achievable in 20–60 minutes first, e.g., reviewing `1_intent.md`/`2_spec.md`, advising on a claim register, or nominating a problem statement)

---

## Step 3: Propose New Collaborative Project(s) with AI Agents

Whenever the profile reveals a high-leverage opportunity not covered by an existing repo — or when the user asks to co-create something new — propose **1 to 2 new project concepts**.

For each proposed project, define:
1. **Working Title & One-Sentence Objective** (aligned with Boss of AI's mission: *Preparing Educational Institutions, the Academic Community, and Society for Abundant Intelligence*)
2. **T.R.A.C.K. / Srujana Alignment & Target Audience**
3. **Repo & Multi-Folder Workspace Setup**:
   - Proposed slug and dedicated GitHub repo (`github.com/sanchitnis/<slug>` or org repo)
   - Multi-root `.code-workspace` including `../<slug>` and `../bossofai` (template: [`projects/_template-project/project.code-workspace.template`](../../../projects/_template-project/project.code-workspace.template))
4. **Governance & Working Mode**: Mode 1 (Sequential Human-Gated, default) or Mode 2 (Deliberation Board for high-stakes/contested work); stakes level (`Light` / `Standard` / `Heavy`).
5. **Human + AI Agent Collaboration Model**:
   - **Human Collaborator / Mentor**: Strategic direction, domain judgment, empirical/real-world grounding, review gate sign-off.
   - **AI Agents**: Literature synthesis, `0_context.md` / `1_intent.md` / `2_spec.md` drafting, claim tracking (`claims.md`), blind peer review (`protocols/agentic-loops.md`), and rapid prototyping.
6. **First Milestone**: Draft `0_context.md` and `1_intent.md` together after an initial 20-minute alignment call.

> **HEITL Guardrail**: Do NOT create the new GitHub repository, scaffold project folders, or edit `projects/README.md` until the user explicitly approves.

---

## Step 4: Create Draft Outreach Email(s) for Human Review

Read [`references/profile-and-email-templates.md`](./references/profile-and-email-templates.md) and existing templates in [`outreach/templates/email/`](../../../outreach/templates/email/) for tone and standard Boss of AI links.

Produce **1–2 tailored draft emails** (and optionally a short LinkedIn/WhatsApp note if useful):
- **Draft A (Primary)**: Tailored to the strongest fit — inviting them to join 1–2 specific existing projects OR co-initiate the proposed new project, with a clear, low-friction next step.
- **Draft B (Alternative / Dual-Track, if helpful)**: E.g., Institutional Nodal Hub / organizational partnership framing vs. individual advisory/research framing.

### Email Quality & Grounding Rules
1. **Personalize with real facts**: Reference specific papers, initiatives, talks, or organizational programs from Step 1. Never use generic flattery ("I was deeply impressed by your illustrious career").
2. **Be transparent & non-hyped**: State clearly what stage the matched project is in (e.g., Stage 2 spec, active research draft, pilot prototype) — match Boss of AI's honest engineering culture.
3. **Mark missing fields explicitly**: Use `[VERIFY: recipient email]`, `[VERIFY: preferred salutation]`, etc., for anything not provided.
4. **Low-friction CTA**: Offer two easy paths — (a) a 20-minute exploratory call, or (b) async review of a single short artifact (`1_intent.md`, `README.md`, or `2_spec.md`).
5. **Standard Links & Sign-off**:
   - Portal: `https://bossofai.org`
   - Concept Note: `https://github.com/sanchitnis/bossofai/blob/main/strategy/concept-note.md`
   - Specific matched project/repo URL(s)
   - Sign-off: Dr. Sanjay Chitnis, Founder & Lead Orchestrator, Boss of AI (`sanjay.chitnis@gmail.com`)

**Saving Drafts**: Save the complete onboarding brief + draft email(s) to `outreach/drafts/<collaborator-slug>-YYYY-MM-DD.md` with YAML frontmatter `status: draft-awaiting-human-review`, AND present the draft email(s) directly in the response so Sanjay can review, edit, and send them himself.

---

## Step 5: Post-Confirmation Onboarding (Only After Human Approval)

Once Sanjay confirms the person/organization has agreed to collaborate:
1. **Record in Ecosystem Data** (only with confirmed role & consent):
   - Mentors/Reviewers -> `data/mentors.json` (set `"status": "Active"`)
   - Institutional/Org Collaborators -> `data/collaborators.json`
2. **Attach to Existing Project** (if joining one):
   - Add their name, role, and conflict-of-interest/gate scope to the project's `0_context.md` (or the target repo's `README.md` / `CONTEXT.md`).
3. **Launch New Project** (if starting one):
   - Scaffold the dedicated project repo/folder from `projects/_template-project/`, seed `0_context.md` and `1_intent.md`, create a `.code-workspace` including `../bossofai` using [`projects/_template-project/project.code-workspace.template`](../../../projects/_template-project/project.code-workspace.template), and register the project in [`projects/README.md`](../../../projects/README.md) and [`projects/PORTFOLIO_STRATEGY_AND_STATUS.md`](../../../projects/PORTFOLIO_STRATEGY_AND_STATUS.md).
