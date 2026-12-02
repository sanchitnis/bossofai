# Boss of AI — Combined Portfolio Strategy, Plan & Status

> **Last scanned & verified**: `2026-12-02` (parent directory `d:\sanjay\`, `d:\sanjay\0 workspaces\`, and GitHub `sanchitnis` + `bossofaiorg`).
> **Registry**: See [`projects/README.md`](./README.md) for the complete index of internal projects and federated GitHub repositories.  
> **Collaborative Showcase & Archive List**: See [`projects/COLLABORATIVE_PROJECTS.md`](./COLLABORATIVE_PROJECTS.md).  
> **Dec 10 Rollout Sprint Plan**: See [`planning/sprint_plan.md`](../planning/sprint_plan.md).  
> **Private Chief-of-Staff Orchestration & Playbooks**: Maintained privately in `../srujana-boss` (`02-Strategic-Horizons/KEY_PROJECTS.md` and `06-Playbooks-And-Templates/`).

---

## 1. Federated Multi-Repo + Workspace Architecture

Boss of AI operates as a **federated hub-and-spoke ecosystem**:
- **The Hub (`bossofai`)**: Holds the shared mission, governance rules (`AGENTS.md`), verification protocols (`protocols/agentic-loops.md`), reusable agent skills (`.agents/skills/`), strategic knowledge base (`wiki/`), outreach engine (`outreach/`), and the **Master Project Registry** (`projects/README.md`) + this **Combined Strategy, Plan & Status** document.
- **The Spokes (Dedicated Project Repositories)**: Each substantive project lives in its **own GitHub repository** (e.g., `github.com/sanchitnis/<repo>` or `github.com/bossofaiorg/<repo>`), keeping code, literature, datasets, and collaborator access clean and independent.
- **The Shared Workspace Layer (`.code-workspace`)**: Every project workspace (stored in `../0 workspaces/*.code-workspace` or the project root) mounts **both** the project repo and `../bossofai`:
  ```json
  {
    "folders": [
      { "path": "../<project-repo>" },
      { "path": "../bossofai" }
    ]
  }
  ```
  Adding `../bossofai` to every project workspace gives human collaborators and AI coding agents direct access to Boss of AI's skills (including `onboard-collaborator-mentor`, `ai-native-project-engine`, `expert-peer-review`, `literature-survey`), protocols, and portfolio context without duplicating them in every repo.

> **Workspace Audit Finding (2026-11-26)**: In `../0 workspaces/`, only **`0AI-transformation-industry.code-workspace`** (`../bossofai` + `../ai-transformation`) and **`1L006learning-hub.code-workspace`** (includes `../bossofai`, though `../learning-hub` and `../aihub` now reside inside `bossofai/`) currently mount `../bossofai`. Most other project workspaces only mount `../<project-repo>`, and recent active repos (`nyayaroh`, `paper-reading`, `purushartha-alignment`, `ai-absorption-bottleneck`) do not yet have `.code-workspace` files. Template for new/updated workspaces: [`projects/_template-project/project.code-workspace.template`](./_template-project/project.code-workspace.template).

---

## 2. Combined Portfolio Strategy

All federated projects advance Boss of AI's **Cascading Transformation** across three tiers and the **T.R.A.C.K.** / **Srujana Pathway** engines:

| Strategic Track | Mission Role | Key Active Repos & Projects | Primary Collaborator / Mentor Archetypes Needed |
|---|---|---|---|
| **0. Core Governance & Platforms (`C` / Meta-Studio)** | Organization charter, web platform (`bossofai.org`), life/work orchestration skills, and AI-native project templates | `bossofai` (`project0bossofai`, `project3prodigym`, `aihub/`, `learning-hub/`), `srujana-boss`, `prakamyagym` *(local)*, `project-template` *(local)* | Independent governance/legal/privacy reviewers (solving `project0bossofai` single-human-gate risk), psychometric/habit experts, university Nodal Hub sponsors |
| **T. Teaching, Curriculum & Assessment (`L` / Learning)** | AI-native pedagogy, teacher training, open technical curricula, and exam/mastery gyms | `project1aigurukul` *(spinning out)*, `nyayaroh`, `CourseDesign`, `learn-ai-engineering`, `microgpt-academy-india`, `spec-first-python`, `paper-reading`, `the-primer` | Law faculty reviewers (`nyayaroh`), K-12 & higher-ed pedagogy experts, CS/AI educators, Socratic mentors (Gurus) |
| **R. Research, Verification & Deep-Tech (`R` / Research)** | Rigorous AI-assisted research, anti-hallucination verification, and scientific/engineering benchmarks | `WeatherAgri`, `ai-absorption-bottleneck`, `agentic-scheduling`, `drone-fault-detection`, `purushartha-alignment` *(private)*, `autoresearch`, `learning-control`, `JP-AI-future-study`, `maths-research` *(local)* | Domain faculty co-investigators (agriculture, UAV/control, manufacturing, philosophy/alignment), independent benchmark/methodology auditors (S6/Stage 4), peer reviewers |
| **P & C. Applied Ventures, Consulting & Tools (`P` / `C`)** | Deployable products, organizational AI transformation, agentic media, and domain platforms | `ai-transformation` (`bossofaiorg`), `project2medicolegal`, `heathcare-disputes/`, `SrujanaBuddy`, `SrujanaSangama`, `Hitaishin`, `android-llm`, `OpenMontage`, `video-creator`, `agentic-architecture-studio`, `ai-grant-writer`, `Kiro` | Enterprise CTOs & FDE partners (`ai-transformation`), medicolegal/cybersecurity experts (`project2medicolegal`), architectural leadership, NGO/community partners |

---

## 3. Combined Execution Plan (Portfolio Priorities)

Respecting `project0bossofai`'s **WIP discipline** (never overloading a single human approval gate across too many Stage 3+ deliverables simultaneously), portfolio execution is sequenced into **four practical horizons**:

### Horizon 1 — Unblock Flagship Gates & Add Independent Human Reviewers (Immediate)
1. **Recruit Independent Experts & Reviewers** (using `.agents/skills/onboard-collaborator-mentor/SKILL.md`):
   - `project0bossofai`: Fill at least 3 independent advisory/reviewer seats (`D-002`, `D-008`) and resolve legal/data-protection open questions (`D-001`, `D-009`).
   - `nyayaroh`: Onboard Maharashtra/JMFC law faculty reviewers to certify BNS/BNSS/BSA/CrPC/CPC sections (`docs/about.md`).
   - `ai-transformation`: Complete Stage 4 review on `projects/ai-transformation-consulting` (`7da8b69` frozen on deliberation board).
   - `WeatherAgri`: Advance post-v2.3 verification and publication readiness with `SC`, `LR`, `AK`.
   - `ai-absorption-bottleneck`: Push to GitHub remote when ready and enlist an independent model/human reviewer for `S6` audit of `playbook/` and `verification/`.

### Horizon 2 — Standardize Multi-Repo Workspaces & Collaboration Readiness
1. **Add `../bossofai` to Active `.code-workspace` Files**: Start with `0R002WeatherAgri`, `1R011JP-AI-future-study`, `1R012drone-fault-detection`, `1P008SrujanaBuddy`, `1C004SrujanaSangama`, `1L005CourseDesign`, and create workspaces for `nyayaroh`, `paper-reading`, `ai-absorption-bottleneck`.
2. **Fix Stale Workspace Paths**: Update `1L006learning-hub.code-workspace` and `1P007aihub.code-workspace` to reflect that `learning-hub/` and `aihub/` currently reside inside `bossofai/` (or spin them out to dedicated repos when ready).
3. **Collaborator-Ready Repo Hygiene**: For repos marked "Open for Collaboration" that lack a `README.md`, `LICENSE`, or `AGENTS.md` (e.g., `drone-fault-detection`, `agentic-architecture-studio`, `ai-grant-writer`, `agentic-scheduling`, `nyayaroh`), add a clear `README.md` + `CONTRIBUTING.md` / `AGENTS.md` pointer before inviting external contributors.

### Horizon 3 — Spin Out & Activate High-Leverage Incubation Projects
1. **Spin Out `project1aigurukul`** to `sanchitnis/aigurukul` as planned in `projects/README.md`, retaining a federated registry link in `bossofai`.
2. **Initialize or Consolidate Seed/Empty Repos**: Decide for each empty/1-commit seed repo (`ai-playbooks`, `Grand-Challenge-mentor`, `WhatsApp-Chat-Miner`, `MyToDoApp`, `the-primer`, `Kiro`) whether to promote to active Mode 1 lifecycle, merge into `bossofai`/`PROdiGYM` challenges, or archive.
3. **Initialize Git & Remote for Local-Only Projects** (`prakamyagym`, `project-template`, `ai-absorption-bottleneck`, `maths-research`) if intended for external collaboration.

### Horizon 4 — Ecosystem Scale (Institutional Nodal Hubs & PROdiGYM)
1. Lock `project3prodigym/2_spec.md` after light verification and Sanjay's sign-off before Phase 1 build.
2. Convert outbound collaborator/university/CTO outreach (`outreach/drafts/`) into signed Nodal Hub commitments and active PROdiGYM Gurus (`data/mentors.json`, `data/collaborators.json`).

---

## 4. Combined Portfolio Status Snapshot (Verified 2026-11-26)

Counts observed across `d:\sanjay\` (excluding `0 workspaces`, `archived`, `backup`, `zoom`, `regent-school`):
- **Total Git Repositories**: `34` (33 with GitHub `origin` remotes + `1` local-only git repo: `ai-absorption-bottleneck`).
- **Active / Recently Iterated Repos (Oct–Nov 2026 commits)**: `9` (`paper-reading`, `nyayaroh`, `purushartha-alignment` *(private)*, `srujana-boss`, `bossofai`, `ai-transformation`, `WeatherAgri`, `ai-absorption-bottleneck`, `drone-fault-detection`).
- **Established / Stable Open Collaboration Repos (May–Sep 2026)**: `13` (`JP-AI-future-study`, `SrujanaSangama`, `SrujanaBuddy`, `Hitaishin`, `CourseDesign`, `android-llm`, `microgpt-academy-india`, `spec-first-python`, `video-creator`, `OpenMontage`, `learn-ai-engineering`, `autoresearch`, `agentic-scheduling`).
- **Early Seeds / Single-Commit Repos**: `6` (`agentic-architecture-studio`, `ai-grant-writer`, `learning-control`, `the-primer`, `Kiro`, `MyToDoApp`).
- **Empty Git Shells (0 commits, `HEAD` unborn)**: `3` (`ai-playbooks`, `Grand-Challenge-mentor`, `WhatsApp-Chat-Miner`).
- **Personal / Non-Public Git Repos (additional to `purushartha-alignment`)**: `3` (`srujana-memory`, `SecondBrain`, `shubhamangal`).
- **Non-Git Local Project Folders**: `5` (`prakamyagym`, `project-template`, `maths-research`, `teacher-training`, `photo-processing`).
- **Internal `bossofai` Tracks**: `4` numbered lifecycle projects (`project0bossofai`, `project1aigurukul`, `project2medicolegal`, `project3prodigym`) + `3` internal sub-projects (`aihub/`, `learning-hub/`, `heathcare-disputes/`).

> **Maintenance Rule**: Whenever a project completes a lifecycle gate, moves to its own GitHub repo, or opens/closes to collaborators, update both [`projects/README.md`](./README.md) and Section 4 above.
