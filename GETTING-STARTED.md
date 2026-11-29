# Getting Started with Boss of AI (bossofai.org)

> This guide is for **human contributors, learners, faculty, and mentors**. (If you are configuring or running an AI agent, see [`AGENTS.md`](./AGENTS.md).)

## Quick Start in 3 Steps

1. **Review Strategic Direction:** Read [`README.md`](./README.md) and [`strategy/concept-note.md`](./strategy/concept-note.md) to align on the vision of Cascading Transformation and Abundant Intelligence.
2. **Understand the Pathways:** Read [`wiki/srujana_pathway.md`](./wiki/srujana_pathway.md) (for learners) and [`wiki/track_framework.md`](./wiki/track_framework.md) (for faculty).
3. **Launch or Join an AI-Native Project:** Open this workspace in your agentic IDE, browse [`projects/README.md`](./projects/README.md), copy [`projects/_template-project/`](./projects/_template-project/) to create a new project, and collaborate with your AI agent and human peers to populate `0_context.md` and `1_intent.md`.

---

## Human–Human–AI Collaboration: Do's and Don'ts

Boss of AI pairs **human experts and peers** with **AI agents** under **Human-in-the-Loop (HEITL)** discipline. AI brings speed, breadth, and tireless iteration; humans bring judgment, ethics, domain truth, and accountability. Every human collaborator is expected to uphold the practices below.

### 1. AI Usage Transparency & Accountability (Required)

Whenever you use AI tools or agents to help create, edit, analyze, or write code/content for a Boss of AI project or submission:

1. **Declare AI usage:** State clearly which AI tool(s)/model(s) were used and which parts of the work they assisted with.
2. **Share your prompt(s):** Include the key prompt(s) you used (or link to a committed prompt/session log) so peers and mentors can inspect how the output was steered, verify assumptions, and learn from your workflow.
3. **Declare human review and accept full responsibility:** Explicitly state that you personally reviewed, verified, and tested the material, and that **you—as the human author—take full responsibility** for its accuracy, citations, licensing, and any errors or omissions. (*"The AI generated it" is never an excuse.*)

You can copy and paste this short block into any pull request, deliverable, or review note:

```markdown
### AI Usage & Accountability Declaration
- **AI tool / model used:** [e.g., Gemini / Claude / Copilot / None]
- **Scope of AI assistance:** [e.g., first-pass outline, code scaffolding, literature search]
- **Key prompt(s):** [paste the prompt(s) used or link to the committed prompt log]
- **Human review & responsibility:** I have personally read, verified (including sources, claims, and tests), and edited this work. As the human author, I take full responsibility for its quality, accuracy, and any errors.
```

---

### 2. Do's — Working Effectively Together

- **Do think first, prompt second:** Frame the problem, state your own hypothesis or trade-offs, and understand the domain before asking AI to generate options—AI should amplify your judgment, not replace your thinking.
- **Do align with human collaborators before scaling with AI:** Lock `0_context.md`, `1_intent.md`, and `2_spec.md` with your human peers/mentors before instructing AI to generate large drafts (`3_draft.md`) or code.
- **Do keep context in committed artifacts, not private chats:** Record decisions (`decisions.md`), claims (`claims.md`), and specs in the repository so teammates and future contributors can read cold without needing your private AI chat history.
- **Do respect your fellow humans' attention:** Distill, edit, and verify AI outputs before asking a peer, mentor, or reviewer to read them. Send signal, not raw generated volume.
- **Do verify every fact, citation, metric, and URL:** Independently open and check every cited paper, link, number, and code behavior. Agreement between multiple AI models is not proof of truth—sources settle facts. Mark anything unverified explicitly.
- **Do declare known weaknesses upfront:** Note where you or your AI assistant are least confident so reviewers can focus on real risks early.
- **Do use AI as a sparring partner, not an oracle:** Ask AI to challenge your assumptions, run independent checks, and surface counterarguments—then bring the real trade-offs to your human team for decision.
- **Do deliver feedback human-to-human:** When reviewing a peer's or learner's work, steelman their argument first, separate disputes of **Fact** from **Interpretation / Value / Risk**, and write in your own thoughtful human voice—even if AI helped spot defects.
- **Do preserve open disagreement and real history:** Record unresolved disagreements in `decisions.md` or the Dissent Register instead of smoothing them over, and record work done outside the lifecycle honestly in `0_context.md`.
- **Do credit humans and respect IP/licensing:** Attribute human co-authors, mentors, and prior sources clearly, and verify open-source licenses and academic integrity requirements for any AI-assisted code or text.
- **Do leave others stronger:** Share reusable prompts, lessons learned, and pitfalls (`6_feedback.md`) so the whole human community learns faster.

---

### 3. Don'ts — What Breaks Trust

- **Don't hide or understate AI involvement:** Never submit AI-assisted writing, analysis, or code as unassisted work, and never omit the prompt and human-review declaration.
- **Don't outsource responsibility to the tool:** Never blame an AI model for a fabricated citation, security flaw, biased framing, or factual error in work that carries your name.
- **Don't submit anything you cannot explain or defend:** Never commit code, math, arguments, or claims you don't understand well enough to walk a peer or mentor through in a review or viva.
- **Don't dump unreviewed "AI slop" on reviewers:** Never open a pull request, post a review comment, or submit an artifact that you have not read line-by-line and validated yourself.
- **Don't weaponize AI in human disagreements:** Never flood a teammate with AI-generated walls of text or harsh automated critiques to win an argument.
- **Don't paste private or sensitive data into external AI tools:** Never share student/participant PII, emails, credentials, API keys, or confidential partner material with third-party models without explicit authorization and DPDPA-compliant consent.
- **Don't self-approve or bypass human gates on high-stakes work:** Never treat AI approval as human sign-off, and never publish curricula, governance charters, policy briefs, safety claims, child-facing materials, or external commitments without independent human review (`4_review.md`).
