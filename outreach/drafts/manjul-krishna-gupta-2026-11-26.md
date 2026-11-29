---
collaborator_slug: manjul-krishna-gupta
name: Prof. Manjul Krishna Gupta
entity_type: individual
date: 2026-11-26
status: draft-awaiting-human-review
sources_reviewed:
  - https://www.linkedin.com/in/manjulkrishnagupta/ (handle provided by user; direct LinkedIn page gated)
  - Public web search (2026-11-26): RV University faculty profile, Medium articles, student project mentorship records
candidate_roles:
  - Institutional Nodal Hub Faculty Champion / Executive Liaison (RV University)
  - Independent Stage 4 / Mode 2 Expert Reviewer (Technology, Business & AI)
  - Co-Investigator / Capstone Mentor (PROdiGYM & Applied AI)
matched_projects:
  - project3prodigym (bossofai/projects/project3prodigym)
  - ai-transformation (github.com/bossofaiorg/ai-transformation)
  - CourseDesign (github.com/sanchitnis/CourseDesign)
  - agentic-scheduling (github.com/sanchitnis/agentic-scheduling)
proposed_new_project: ai-economics-and-fde-capstone-lab
---

# Onboarding Assessment: Prof. Manjul Krishna Gupta

## 1. Profile Synthesis (Grounded Facts)
- **Affiliation / Role**: Professor / Professor of Practice at **RV University (RVU)**, Bengaluru (associated with School of Business / School of Computer Science & Engineering).
- **Industry & Academic Background**: Alumnus of **IISc Bangalore** and **HBTU Kanpur**; prior semiconductor software & tech industry background including roles at **Qualcomm** and **Cisco**.
- **Core Expertise**: Generative AI, AI/ML, Robotics, Quantum Computing, and the intersection of AI, business, and economics; active mentor for student capstone projects, GDG-on-campus/hackathon initiatives, and applied research.
- **Boss of AI Alignment (T.R.A.C.K. / Srujana)**: Strong fit across **T** (experiential student mentorship), **R** (applied AI, business/economics & deep-tech capstones), and **A** (Guru-style student mentoring). Bridges Srujana Stages 2–4 (applied internships -> research -> venture).
- **Unverified / Missing Details**:
  - `[VERIFY: Official RV University email / personal email]`
  - `[VERIFY: Exact current title & department at RV University from LinkedIn PDF]`
  - `[VERIFY: Whether RV University has an institutional AI-readiness mandate or capstone course open for pilot]`

## 2. Recommended Existing Projects to Join
| Project / Repo | GitHub / Path | Why It Fits | Proposed Role (Human + AI Agents) | First Concrete Step |
|---|---|---|---|---|
| **PROdiGYM** | [`bossofai/projects/project3prodigym`](../../projects/project3prodigym/) | He actively mentors RVU students on hackathons, capstones, and AI product building. | **Faculty Guru & Spec Reviewer** (human); AI agents run 3DLA baseline/chain scaffolding (`prodigym-collab-project-starter`). | Review `2_spec.md` & test a 2-week P4/P5 challenge with 1 RVU student squad. |
| **AI Transformation (FDE Arm)** | [`bossofaiorg/ai-transformation`](https://github.com/bossofaiorg/ai-transformation.git) | Combines Qualcomm/Cisco industry depth with RVU School of Business/CSE perspective on AI + economics. | **Mode 2 Stage 4 Expert Reviewer** (Business & Enterprise Lens) on frozen `ai-transformation-consulting` artifacts. | 30-min blind review of `projects/ai-transformation-consulting/` spec/deliverables. |
| **CourseDesign** | [`sanchitnis/CourseDesign`](https://github.com/sanchitnis/CourseDesign.git) | Parallel Bengaluru university course-architecture effort (REVA templates, syllabi, microlearning decks). | **Co-Author / Reviewer** adapting agentic course design for AI + Business/Economics electives. | Review 1 existing course architecture template for cross-university reuse. |
| **Agentic Scheduling** | [`sanchitnis/agentic-scheduling`](https://github.com/sanchitnis/agentic-scheduling.git) | Fits his semiconductor/industrial systems + AI/ML background. | **Independent Methodology Reviewer** on digital-twin LLM robustness experiments. | Read `PROJECT_BRIEF.md` and critique experimental assumptions. |

## 3. Proposed New Joint Project (With AI Agents)
- **Working Title**: **Bengaluru University × Industry FDE Capstone Studio** (`rvu-fde-capstone` or an RVU Nodal Hub track)
- **One-Line Goal**: Turn semester student capstones in AI, Robotics, and Business/Economics into verified, industry-sponsored Forward Deployed Engineer (FDE) prototypes using Boss of AI's 6-stage lifecycle.
- **Workspace & Repo**: Dedicated GitHub repo `sanchitnis/fde-capstone-studio` (or RVU hub repo) + `.code-workspace` linking `../bossofai`.
- **Working Mode**: **Mode 1** (Sequential Human-Gated) with Prof. Manjul Krishna Gupta and industry SPOCs at Stage 2 (`2_spec.md`) and Stage 4 (`4_review.md`).
- **Human vs. AI Agent Split**:
  - **Human (Prof. Gupta + Industry Mentors)**: Frame real-world problem statements, coach students Socratically (Guru role), and sign off on rigor/ethics.
  - **AI Agents**: Draft `0_context.md`/`1_intent.md`, synthesize literature, maintain `claims.md`, and run blind peer-review checks before the faculty gate.
- **First Milestone**: Co-draft `0_context.md` and `1_intent.md` for a 1-semester pilot cohort after a 20-minute call.

## 4. Draft Outreach Email for Human Review

**To:** `[VERIFY: Prof. Manjul Krishna Gupta's email]`  
**Subject:** Connecting on AI-native student capstones & RV University × Boss of AI collaboration  

Dear Prof. Manjul Krishna Gupta,

I hope you are doing well.

I have been following your work bridging semiconductor/systems experience (Qualcomm, Cisco) with faculty mentorship at RV University across Generative AI, Robotics, Quantum Computing, and the intersection of AI with business and economics.

I am reaching out because we are building **Boss of AI** ([https://bossofai.org](https://bossofai.org)), an open-source, human-in-the-loop (HEITL) execution hub in Bengaluru focused on preparing educational institutions, faculty, and students for the era of Abundant Intelligence. Two ideas where your perspective would be especially valuable:

1. **Join an active track as an Expert Reviewer or Faculty Guru:**
   - **PROdiGYM** ([https://github.com/sanchitnis/bossofai/tree/main/projects/project3prodigym](https://github.com/sanchitnis/bossofai/tree/main/projects/project3prodigym)) — a challenge-based "gym for brain" built around our 4-stage Srujana Pathway, currently at **Stage 2 (Spec)** before build begins. Your input as a capstone mentor on our challenge-project design would directly shape how engineering/business students work alongside AI agents.
   - **AI Transformation Consulting** ([https://github.com/bossofaiorg/ai-transformation](https://github.com/bossofaiorg/ai-transformation)) — our consulting/enablement track helping Indian organizations build internal Forward Deployed Engineers (FDEs), currently entering **Stage 4 expert review**. Given your industry and Business/CSE background, an independent review pass would be tremendously helpful.

2. **Co-launch an RV University Nodal Hub / FDE Capstone Studio:**
   We could also explore a lightweight pilot where RVU student teams tackle real industry problems in AI + business/economics using our open 6-stage spec-first workflow (`0_context` → `5_final`), with AI agents handling literature synthesis and verification checks while you and industry mentors stay in the driver's seat as Gurus.

If either resonates, I would value a **20-minute conversation** at your convenience — or, if you prefer something async, I can send a single 5-minute spec (`1_intent.md` / `2_spec.md`) for your candid critique.

Warm regards,

**Dr. Sanjay Chitnis**  
Founder & Lead Orchestrator, Boss of AI  
Email: sanjay.chitnis@gmail.com  
Web: [https://bossofai.org](https://bossofai.org)  
Concept Note: [https://github.com/sanchitnis/bossofai/blob/main/strategy/concept-note.md](https://github.com/sanchitnis/bossofai/blob/main/strategy/concept-note.md)
