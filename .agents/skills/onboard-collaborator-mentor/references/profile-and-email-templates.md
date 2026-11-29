# Onboarding Brief & Outreach Email Templates

Use this reference when executing `.agents/skills/onboard-collaborator-mentor/SKILL.md` to format saved onboarding briefs (`outreach/drafts/<slug>-YYYY-MM-DD.md`) and tailored outreach emails.

---

## 1. Saved Onboarding Brief Format (`outreach/drafts/<slug>-YYYY-MM-DD.md`)

```markdown
---
collaborator_slug: <slug>
name: <Name or Organization>
entity_type: individual | organization
date: YYYY-MM-DD
status: draft-awaiting-human-review
sources_reviewed:
  - <URL, LinkedIn export, paper citation, or note>
candidate_roles:
  - <e.g., Independent Expert Reviewer, Co-Investigator, Institutional Nodal Hub>
matched_projects:
  - <repo-or-project-slug>
proposed_new_project: <proposed-slug-or-none>
---

# Onboarding Assessment: <Name / Organization>

## 1. Profile Synthesis (Grounded Facts)
- **Affiliation / Role**: ...
- **Core Expertise**: ...
- **Key Verified Work / Evidence**: ...
- **Boss of AI Alignment (T.R.A.C.K. / Srujana)**: ...
- **Unverified / Missing Details**: ...

## 2. Recommended Existing Projects to Join
| Project / Repo | GitHub / Path | Why It Fits | Proposed Role (Human + AI Agents) | First Concrete Step |
|---|---|---|---|---|
| ... | ... | ... | ... | ... |

## 3. Proposed New Joint Project (Optional / If Applicable)
- **Title & One-Line Goal**: ...
- **Workspace & Repo**: Separate GitHub repo `<slug>` + `.code-workspace` linking `../bossofai`
- **Working Mode**: Mode 1 (Sequential Human-Gated) / Mode 2
- **Human vs. AI Agent Split**: ...
- **First Milestone**: Co-draft `0_context.md` and `1_intent.md`

## 4. Draft Outreach Email(s) for Review
...
```

---

## 2. Tailored Email Skeletons (Pick & Adapt by Persona)

### Archetype A: Individual Expert / Researcher / Mentor / Reviewer
- **Tone**: Peer-to-peer, intellectually specific, respectful of their time.
- **Structure**:
  1. **Subject**: Specific to their work + concrete Boss of AI hook (avoid generic "Partnership Opportunity").
  2. **Opening**: Name one specific paper, talk, or initiative from their profile and why it connects to a real problem Boss of AI is working on.
  3. **Brief Context (2–3 sentences)**: Boss of AI (`bossofai.org`) prepares educational institutions, faculty, learners, and society for abundant intelligence via open, human-in-the-loop (HEITL) AI-native projects.
  4. **Concrete Collaboration Options (1–2 specific paths)**:
     - *Join an existing project*: Name the exact repo/project, current honest stage, and specific role (e.g., Stage 4 independent reviewer, co-author on benchmark/claim verification, or PROdiGYM Socratic Guru).
     - *Or co-launch a new project*: 2-sentence sketch of a joint repo where they supply domain judgment and AI agents handle drafting/synthesis/verification.
  5. **Low-Friction Ask**: 20-minute call OR async comments on a single short document (`1_intent.md` / `README.md`).
  6. **Links & Sign-off**: `https://bossofai.org`, specific repo link(s), `Dr. Sanjay Chitnis`.

### Archetype B: Organization / University / Industry / R&D Body
- **Tone**: Strategic, outcome-oriented, grounded in real institutional workflows.
- **Structure**:
  1. **Subject**: Concrete shared mission or pilot (e.g., Institutional Nodal Hub / FDE Enablement / Joint R&D Probe).
  2. **Opening**: Reference the organization's real published mandate, program, or recent initiative.
  3. **Value Exchange**:
     - For **Universities/HEIs**: Srujana 4-Stage Pathway + T.R.A.C.K. faculty enablement + Nodal Hub model (1 Executive Sponsor + 4 SPOCs) + shared open repos.
     - For **Industry / Tech Orgs**: Real problem statements -> mentored student/faculty probes, Forward Deployed Engineer (`ai-transformation`) enablement, or milestone-based R&D.
     - For **Policy / Foundations / Research Orgs**: Open-source evidence-grounded artifacts, sovereign AI talent, or joint research tracks.
  4. **Specific Existing Track(s) or New Joint Track**: Link to relevant repo(s) in `github.com/sanchitnis` / `github.com/bossofaiorg`.
  5. **Low-Friction Ask**: 20-minute scoping conversation with Sanjay and relevant SPOCs.
  6. **Links & Sign-off**: `https://bossofai.org`, `https://github.com/sanchitnis/bossofai/blob/main/strategy/concept-note.md`, `Dr. Sanjay Chitnis`.
