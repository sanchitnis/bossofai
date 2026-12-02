# Boss of AI Projects Registry (`projects/`)

Welcome to the **Federated Project Registry** of Boss of AI (`bossofai.org`). While the **Wiki** (`wiki/`) stores our enduring methodologies and frameworks, this registry coordinates:
1. **Core Lifecycle Projects** housed inside `bossofai/projects/`, and
2. **Federated GitHub Repositories** in the parent workspace (`../`) — where each project maintains its own GitHub repository and a multi-folder `.code-workspace` adding `../bossofai`.

> **Combined Strategy, Plan & Status**: Read [`PORTFOLIO_STRATEGY_AND_STATUS.md`](./PORTFOLIO_STRATEGY_AND_STATUS.md) for the portfolio-wide strategy, horizon plan, workspace audit, and cross-repo status summary.  
> **Open Collaborative Showcase & Archive Triage**: Read [`COLLABORATIVE_PROJECTS.md`](./COLLABORATIVE_PROJECTS.md) for the curated list of collaborative projects others can join or suggest (and the list of repos recommended for GitHub archiving).  
> **Launch Sprint (Dec 10, 2026)**: See [`planning/sprint_plan.md`](../planning/sprint_plan.md).  
> **Lifecycle & Verification Rules**: Every project follows the 6-stage **AI-Native Project Lifecycle** ([`ai-native-project-playbook.md`](../ai-native-project-playbook.md)) and the verification protocol ([`protocols/agentic-loops.md`](../protocols/agentic-loops.md)).

---

## 📋 The Chronological & Concept Dependency Artifact Loop

All lifecycle project directories maintain numeric prefixes (`0_` onwards) so files appear in strict chronological and concept dependency order:

```text
projects/<project-slug>/
├── 0_context.md          # Standing facts, current state, working mode, glossary
├── 1_intent.md           # Stage 1 Plan: problem, hypotheses, outcome-based Done, risks
├── 2_spec.md             # Stage 2 Design: acceptance criteria, decisions with defaults, verification plan
├── 3_draft.md            # Stage 3 Build: first full draft with conformance check
├── 4_review.md           # Stage 4 Test: outcome of agent verification + human gate
├── 5_final.md            # Stage 5 Deploy: approved deliverable with Known Disagreements
├── 6_feedback.md         # Stage 6 Maintain: feedback triage, outcome readings
├── deliberation_board.md # Issue ledger, Verification Summary, Dissent Register
├── deliberation/         # Per-reviewer, per-round files
├── claims.md             # Every factual claim and its verification status
└── decisions.md          # Human decisions and overrules
```

---

## 🚀 How to Launch a New Federated Project (Separate Repo + Boss of AI Workspace)

1. **Create the dedicated GitHub repository** (e.g., `github.com/sanchitnis/<slug>` or `github.com/bossofaiorg/<slug>`) cloned as a sibling folder `../<slug>`.
2. **Seed the lifecycle scaffold** by copying [`_template-project/`](./_template-project/) into the new repo (or into `bossofai/projects/<slug>/` during Stage 0–1 incubation).
3. **Create a multi-folder `.code-workspace`** from [`_template-project/project.code-workspace.template`](./_template-project/project.code-workspace.template) mounting both `../<slug>` and `../bossofai`.
4. **Fill out `0_context.md` and `1_intent.md`** (stating `## Working Mode` — Mode 1 default) and pause at the human gate.
5. **Register the project** in this file (`projects/README.md`) and update [`PORTFOLIO_STRATEGY_AND_STATUS.md`](./PORTFOLIO_STRATEGY_AND_STATUS.md).

---

## 🗂️ Part A: Core Lifecycle Projects Inside `bossofai`

| # | Project / Sub-Hub | Title & Scope | Current Stage | Status & Collaborator Needs (Verified) |
|---|---|---|---|---|
| 0 | [`project0bossofai/`](./project0bossofai/) | Boss of AI: Establish the Organization (`bossofai.org`) | Stage 1–2 (revised `2026-10-09`) | Intent v2 & spec v2 written; Round 0 pre-review only. **Needs**: independent Light/Heavy reviewers & advisory seats (`D-002`, `D-008`), legal/data-protection counsel (`D-001`, `D-009`), pilot institutional MoUs. |
| 1 | [`project1aigurukul/`](./project1aigurukul/) | AI-Gurukul 2.0: Center of Excellence for Teacher Training | Stage 1–2 (revised `2026-10-09`) | Intent v2 & spec v2 written; Round 0 only. **Spinning out** to dedicated repo `sanchitnis/aigurukul`. **Needs**: pedagogy & teacher-training experts, Stage 4 Heavy panel reviewers. |
| 2 | [`project2medicolegal/`](./project2medicolegal/) | MedAegis 360 — Healthcare Medicolegal, Consent & Cyber Defense Platform | Stage 2: Spec | `1_intent.md` approved with Dr. Santosh Kakade; `2_spec.md` drafted, awaiting expert lock. **Needs**: clinical, DPDPA/medicolegal, and healthcare cybersecurity reviewers. |
| 3 | [`project3prodigym/`](./project3prodigym/) | PROdiGYM: the gym for brain (Srujana Pathway, 3DLA, 64-HCS) | Stage 2: Spec (v3 `2026-10-19`) | `0_context.md`, `1_intent.md`, `2_spec.md` revised to v2/v3; Light loop not yet run; awaiting Sanjay's spec review. **Needs**: DPDP lawyer, psychometrician, habit coach, security/IP reviewers, Gurus. |
| — | [`../aihub/`](../aihub/) | REVA University AI Transformation Hub (Vite/React/Supabase) | Prototype / Active App | Standalone Vite app nested inside `bossofai`; workspace `1P007aihub.code-workspace` & `1L006learning-hub.code-workspace` need path update or dedicated repo spin-out. |
| — | [`../learning-hub/`](../learning-hub/) | Boss of AI Agentic Academic Platform (Docusaurus + Presentation Creator) | Under Construction (`tools/presentation-creator` active) | `README.md` directs agents to `tools/presentation-creator` only for now. **Needs**: curriculum & instructional design collaborators. |
| — | [`../heathcare-disputes/`](../heathcare-disputes/) | Legal Regime for Healthcare Disputes Resolutions in India (Thesis Workspace) | Phase 0: Doctrine | Drafts under `00_doctrine.md`–`09_viva_and_revisions.md`; Gate 0 not started. **Needs**: Indian healthcare law / doctrinal legal reviewers. |

---

## 🌐 Part B: Federated GitHub Projects (Scanned from Parent Folder `../`)

Scanned on `2026-11-26` across `d:\sanjay\` and `d:\sanjay\0 workspaces\`.

### 1. Open for Collaboration — Active & Flagship Tracks (2026)

| Repo & Local Path | GitHub Remote | Workspace (`0 workspaces/`) & `bossofai` Linked? | T.R.A.C.K. / Domain | Current Stage & Status (Last Commit) | Collaboration & Mentor Needs |
|---|---|---|---|---|---|
| [`bossofai`](../) | [sanchitnis/bossofai](https://github.com/sanchitnis/bossofai.git) | `0C001bossofai.code-workspace`, `bossofai.code-workspace` (**Yes**) | Hub / All Pillars | `2026-10-31` (65 commits). Active hub, web portal (`bossofai.org`), `projects/0–3`. | Independent reviewers, institutional Nodal Hubs, Gurus, AI agents. |
| [`ai-transformation`](../../ai-transformation/) | [bossofaiorg/ai-transformation](https://github.com/bossofaiorg/ai-transformation.git) | `0AI-transformation-industry.code-workspace` (**Yes**) | `R` / `C` — Enterprise AI Consulting, FDEs & `organizations-ai-hub/` Portal | `2026-12-02`. `projects/ai-transformation-consulting` frozen at `7da8b69` for Stage 4 review; `organizations-ai-hub/` moved here (from `reva-ai-hub-web`) for org internal portals. | Enterprise CTOs, AI transformation practitioners, Mode 2 Stage 4 reviewers, pilot client orgs. |
| [`WeatherAgri`](../../WeatherAgri/) | [sanchitnis/WeatherAgri](https://github.com/sanchitnis/WeatherAgri.git) | `0R002WeatherAgri.code-workspace` (**Add `../bossofai`**) | `R` — AgriTech / Weather-Conditioned RAG | `2026-10-30` (69 commits). v2.3 evaluation, 208-paper survey, WC-RAG manuscript & fact-checker. | Agronomy/plant pathology faculty, ML evaluation & reproducibility reviewers. |
| [`nyayaroh`](../../nyayaroh/) | [sanchitnis/nyayaroh](https://github.com/sanchitnis/nyayaroh.git) | *None yet* (**Create + add `../bossofai`**) | `T` — Legal Education / MPSC JMFC Prelims PWA | `2026-11-24` (24 commits). Phase 1 live PWA (`nyayaroh.vercel.app`), 13 Acts, offline mocks; drafts awaiting review. | Law faculty & judicial exam experts to review/certify BNS, BNSS, BSA, IPC, CrPC, CPC notes & MCQs. |
| [`paper-reading`](../../paper-reading/) | [sanchitnis/paper-reading](https://github.com/sanchitnis/paper-reading.git) | *None yet* (**Create + add `../bossofai`**) | `T` / `R` — Autonomous Paper Reading & Obsidian Vaults | `2026-11-25` (7 commits). Active multi-agent pipeline (Keshav 3-pass, storyboards, Socratic tutor). | Researchers & faculty testing paper-to-learning-vault workflows across domains. |
| [`drone-fault-detection`](../../drone-fault-detection/) | [sanchitnis/drone-fault-detection](https://github.com/sanchitnis/drone-fault-detection.git) | `1R012drone-fault-detection.code-workspace` (**Add `../bossofai`**) | `R` — UAV Neurosymbolic FDIR | `2026-10-16` (3 commits). Sprint 2 (60 surveyed papers downloaded + Obsidian wiki curriculum). | Aerospace/UAV control engineers, neurosymbolic AI researchers, PX4/AirSim simulation collaborators. |
| [`ai-absorption-bottleneck`](../../ai-absorption-bottleneck/) | *(Local git repo — no GitHub `origin` remote yet)* | *None yet* (**Push to GitHub + add `../bossofai`**) | `R` — Knowledge Work & Verification Bottleneck Paper | `2026-10-16` (3 commits). Planning (`S0`), 6 claims seeded (`V0`), 69 gate tests pass; no results yet. | Economists / AI-of-work researchers; independent S6 reviewer for `playbook/` and `verification/`. |
| [`JP-AI-future-study`](../../JP-AI-future-study/) | [sanchitnis/JP-AI-future-study](https://github.com/sanchitnis/JP-AI-future-study.git) | `1R011JP-AI-future-study.code-workspace` (**Add `../bossofai`**) | `R` / `C` — Study Group Knowledge & Policy Lab | `2026-09-19` (5 commits). 5 Stage 5 deliverables deployed (`projects/`), 176 members, 13 seminars. | Domain policy/education reviewers, seminar speakers, Stage 6 impact tracking contributors. |

### 2. Open for Collaboration — Established Platforms, Curricula & Research Tools

| Repo & Local Path | GitHub Remote | Workspace (`0 workspaces/`) & `bossofai` Linked? | T.R.A.C.K. / Domain | Current Stage & Status (Last Commit) | Collaboration & Mentor Needs |
|---|---|---|---|---|---|
| [`SrujanaSangama`](../../SrujanaSangama/) | [sanchitnis/SrujanaSangama](https://github.com/sanchitnis/SrujanaSangama.git) | `1C004SrujanaSangama.code-workspace` (**Add `../bossofai`**) | `T` / `R` / `A` — Academic AI Agent Workplace | `2026-08-12` (92 commits, MIT). Shared Markdown skills/rules for university faculty & scholars. | Faculty adopters, department pilot leads, skill contributors. |
| [`SrujanaBuddy`](../../SrujanaBuddy/) | [sanchitnis/SrujanaBuddy](https://github.com/sanchitnis/SrujanaBuddy.git) | `1P008SrujanaBuddy.code-workspace` (**Add `../bossofai`**) | `T` / `A` — Student Coaching Companion & Srujana Pathway | `2026-08-12` (66 commits, MIT). Multi-agent student coaching OS (Academics, Aspirations, Wellbeing). | Student mentors, campus counselors, university rollout partners. |
| [`Hitaishin`](../../Hitaishin/) | [sanchitnis/Hitaishin](https://github.com/sanchitnis/Hitaishin.git) | `2P020Hitaishin.code-workspace` (**Add `../bossofai`**) | `A` / `C` — Leadership AI Coaching Skill | `2026-08-11` (19 commits, MIT). Open-source coaching system for Jnana Prabodhini alumni/leaders. | Leadership mentors, Indic philosophy/ethics reviewers, community testers. |
| [`CourseDesign`](../../CourseDesign/) | [sanchitnis/CourseDesign](https://github.com/sanchitnis/CourseDesign.git) | `1L005CourseDesign.code-workspace` (**Add `../bossofai`**) | `T` — Agentic Course Architecture & Slide Decks | `2026-08-06` (20 commits). Templates, syllabi & IPS slide decks for 8 courses (REVA University). | University faculty co-designers, OBE/NBA curriculum reviewers. |
| [`learn-ai-engineering`](../../learn-ai-engineering/) | [sanchitnis/learn-ai-engineering](https://github.com/sanchitnis/learn-ai-engineering) | `2L016learn-ai-engineering.code-workspace` (**Add `../bossofai`**) | `T` — AI Engineer Curriculum & Interview Guide | `2026-05-06` (2524 commits, Licensed). Comprehensive self-paced AI Engineer study guide. | Industry AI engineers for mock reviews, new module PRs, Srujana Stage 2–3 alignment. |
| [`microgpt-academy-india`](../../microgpt-academy-india/) | [sanchitnis/microgpt-academy-india](https://github.com/sanchitnis/microgpt-academy-india.git) | `2L017microgpt-academy-india.code-workspace` (**Add `../bossofai`**) | `T` — Interactive Transformer Education | `2026-08-11` (27 commits, Licensed). Interactive web platform (`microgpt-academy.vercel.app`). | ML educators, Indian-language localization & pedagogy contributors. |
| [`spec-first-python`](../../spec-first-python/) | [sanchitnis/spec-first-python](https://github.com/sanchitnis/spec-first-python.git) | `2L018spec-first-python.code-workspace` (**Add `../bossofai`**) | `T` — Formal Methods & AI-Augmented SWE Course | `2026-08-11` (5 commits). 9-chapter textbook for 3rd-year BTech CSE *(note: README has an unresolved merge marker)*. | CSE faculty, formal-methods reviewers, lab exercise contributors. |
| [`android-llm`](../../android-llm/) | [sanchitnis/android-llm](https://github.com/sanchitnis/android-llm.git) | `2P019android-llm.code-workspace` (**Add `../bossofai`**) | `A` / `T` — On-Device Local LLM Android App | `2026-08-11` (9 commits). Implementation-ready specs for offline LiteRT-LM (`gemma-4-E2B-it`) admission counselor. | Android/Kotlin engineers, edge-LLM optimization mentors. |
| [`OpenMontage`](../../OpenMontage/) | [sanchitnis/OpenMontage](https://github.com/sanchitnis/OpenMontage.git) | `2P021OpenMontage.code-workspace` (**Add `../bossofai`**) | `R` / `T` — Open-Source Agentic Video Production | `2026-08-03` (323 commits, Licensed). Upstream-synced agentic video pipeline (`openmontage.video`). | Media/creative technologists, educational video workflow builders. |
| [`video-creator`](../../video-creator/) | [sanchitnis/video-creator](https://github.com/sanchitnis/video-creator.git) | `2P022video-creator.code-workspace` (**Add `../bossofai`**) | `T` / `C` — Multi-Agent Educational Video Creator | `2026-08-11` (3 commits). `.agents/skills/` + Python scripts + `projects/siribhuvalaya_kumudendu`. | Storytellers, Indic/historical domain experts, TTS/video pipeline contributors. |
| [`agentic-scheduling`](../../agentic-scheduling/) | [sanchitnis/agentic-scheduling](https://github.com/sanchitnis/agentic-scheduling.git) | `1R009agentic-scheduling.code-workspace` (**Add `../bossofai`**) | `R` — Industry 5.0 Digital-Twin LLM Robustness | `2026-08-11` (2 commits). `PROJECT_BRIEF.md` & offline-validated Colab audit (`robustness_audit.ipynb`). | Industrial/operations research faculty, multi-model benchmark runners. |
| [`autoresearch`](../../autoresearch/) | [sanchitnis/autoresearch](https://github.com/sanchitnis/autoresearch.git) | `1R010autoresearch.code-workspace` (**Add `../bossofai`**) | `R` — Autonomous AI for CS Research | `2026-08-11` (1 commit). Sprint 1 literature matrix (20+ papers) complete; Sprint 2 next. | ML research collaborators, soundness/verification auditors. |

### 3. Early Seeds, Local Incubators & Empty Repo Shells (Needs Spec / Repo Hygiene Before External Onboarding)

| Repo / Folder | GitHub Remote | Workspace (`0 workspaces/`) | Status & Notes | Next Action |
|---|---|---|---|---|
| [`agentic-architecture-studio`](../../agentic-architecture-studio/) | [sanchitnis/agentic-architecture-studio](https://github.com/sanchitnis/agentic-architecture-studio.git) | `2C015agentic-architecture-studio.code-workspace` | `2026-08-11` (1 commit). Detailed RIBA/COA architecture studio spec + `validate_schemas.py`, no `README.md`. | Add `README.md` + `../bossofai` to workspace; invite architecture studio mentors. |
| [`ai-grant-writer`](../../ai-grant-writer/) | [sanchitnis/ai-grant-writer](https://github.com/sanchitnis/ai-grant-writer.git) | `2C014ai-grant-writer.code-workspace` | `2026-08-11` (1 commit). Single seed doc (`AI-Powered-STEM-Grant-Writing.md`). | Define `0_context.md` + `1_intent.md` or fold into Boss of AI `R` grant workflows. |
| [`learning-control`](../../learning-control/) | [sanchitnis/learning-control](https://github.com/sanchitnis/learning-control.git) | `2R023learning-control.code-workspace` | `2026-08-11` (1 commit). Markov chain learning control abstract & proof notes. | Add `README.md`; pair with control/RL faculty if advancing to publication. |
| [`the-primer`](../../the-primer/) | [sanchitnis/the-primer](https://github.com/sanchitnis/the-primer.git) | `4L030the-primer.code-workspace` | `2026-08-11` (1 commit). Seed essay (`Exorcising us of the Primer.md`). | Decide whether to develop as pedagogy essay or integrate into `bossofai/wiki/`. |
| [`Kiro`](../../Kiro/) | [sanchitnis/Kiro](https://github.com/sanchitnis/Kiro.git) | `3P026Kiro.code-workspace` | `2026-08-11` (1 commit). Street Vendor Platform (Bangalore) README seed. | Needs `0_context.md` / `1_intent.md` if activated as a civic/community PROdiGYM project. |
| [`MyToDoApp`](../../MyToDoApp/) | [sanchitnis/MyToDoApp](https://github.com/sanchitnis/MyToDoApp.git) | `4P031MyToDoApp.code-workspace` | `2026-08-11` (1 commit). Minimal sandbox (`GEMINI.md` only). | Keep as sandbox or archive. |
| [`ai-playbooks`](../../ai-playbooks/) | [sanchitnis/ai-playbooks](https://github.com/sanchitnis/ai-playbooks) | `0-AIplaybooks.code-workspace` | Consolidated into private `srujana-boss` (`06-Playbooks-And-Templates/`); 0-commit shell ready to archive on GitHub. | Archive on GitHub (`srujana-boss` holds private playbook IP). |
| [`Grand-Challenge-mentor`](../../Grand-Challenge-mentor/) | [sanchitnis/Grand-Challenge-mentor](https://github.com/sanchitnis/Grand-Challenge-mentor.git) | `4L029Grand-Challenge-mentor.code-workspace` | Kept as a separate repo (0 commits; awaiting initial challenge seed). | Keep separate; add `0_context.md` + `1_intent.md` when starting. |
| [`WhatsApp-Chat-Miner`](../../WhatsApp-Chat-Miner/) | [sanchitnis/WhatsApp-Chat-Miner](https://github.com/sanchitnis/WhatsApp-Chat-Miner.git) | `4M032WhatsApp-Chat-Miner.code-workspace` | Kept as a separate repo (0 commits; awaiting initial tool seed). | Keep separate; seed when starting. |
| `prakamyagym/` *(non-git)* | *Not initialized* | `1C003prakamyagym.code-workspace` | Local hub with `AGENTS.md`, `projects/educator-pedagogy-empowerment`, `wiki/`, `.agents/skills/`. | Initialize git + GitHub repo if opening externally, or keep synced with `project3prodigym`. |
| `project-template/` *(moved to `srujana-boss`)* | *Moved to `sanchitnis/srujana-boss`* | `0-AIplaybooks.code-workspace` | Consolidated into `srujana-boss/06-Playbooks-And-Templates/` (playbooks kept private; shareable templates used to pre-populate new repos). | Use `srujana-boss/scripts/new_project_repo.py` when starting a new software repo. |
| `maths-research/` *(non-git)* | *Not initialized* | `2R024maths-research.code-workspace` | Local math research literature survey, `.tex` template, `.bib`, problem statements. | Initialize git + repo if inviting math collaborators. |
| `teacher-training/` *(non-git)* | *Not initialized* | `3L025teacher-training.code-workspace` | Local folder with `📑 AI Teacher Training.docx`. | Consolidate inputs into `project1aigurukul` / `aigurukul` repo. |

### 4. Restricted / Personal / Non-Public Repositories (Do Not Auto-Match for General Outreach)

| Repo & Local Path | GitHub Remote | Status & Handling Rule |
|---|---|---|
| [`purushartha-alignment`](../../purushartha-alignment/) | [sanchitnis/purushartha-alignment](https://github.com/sanchitnis/purushartha-alignment) | `2026-11-01` (23 commits). `CONTEXT.md` states **"private for now"**; Round 1 reviews open, names specific invited advisors (IISc / IIT Madras). Only match for **invited senior AI alignment / Indian philosophy experts** with Sanjay's explicit approval. |
| [`srujana-boss`](../../srujana-boss/) | [sanchitnis/srujana-boss](https://github.com/sanchitnis/srujana-boss) | `2026-11-01` (7 commits). Shareable personal Chief-of-Staff skill engine designed to pair with private `srujana-memory`. Open for skill architecture feedback; do not expose `srujana-memory`. |
| [`srujana-memory`](../../srujana-memory/) | [sanchitnis/srujana-memory](https://github.com/sanchitnis/srujana-memory) | `2026-08-01` (6 commits). **Private personal digital brain** — never expose or assign external collaborators. |
| [`SecondBrain`](../../SecondBrain/) | [sanchitnis/SecondBrain](https://github.com/sanchitnis/SecondBrain.git) | `2026-08-11` (233 commits). Personal/upstream `obsidian-wiki` workspace; not an active Boss of AI collaboration track. |
| [`shubhamangal`](../../shubhamangal/) | [sanchitnis/shubhamangal](https://github.com/sanchitnis/shubhamangal.git) | `2026-08-11` (57 commits). Personal family application — exclude from Boss of AI outreach. |
| `photo-processing/`, `archived/`, `backup/`, `regent-school/`, `zoom/` | *(Non-git utility/archive folders)* | Personal utilities & archives — exclude from Boss of AI outreach. |
