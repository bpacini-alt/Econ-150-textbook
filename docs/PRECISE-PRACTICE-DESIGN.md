# Precise Practice — Design Playbook (working draft)

**Status: Deliberate, thoughtful brainstorming.** Applies to Econ 150 and EDCOR 310, with discipline-specific possibilities.

This is a design notebook: a place to collect promising ideas, working hypotheses, prototype patterns, and questions worth testing. It is not a required chapter template, implementation protocol, scoring rubric, or promise that every chapter will use every engine, tier, question type, or sequence. The ideas below should become more settled only through instructor review, small pilots, student experience, accessibility checks, and evidence of learning.

**Current pilot boundary:** The Econ 15 pilot with Tayleigh and the Econ 16 pilot Benjamin is testing are live experiments. Do not refactor, standardize, or otherwise alter them as part of this documentation work.

## Purpose and working principles worth exploring

We use questions to develop capable, thoughtful, principled people—not IQ, test-taking performance, or scores. Econ students should learn to think like economists; EDCOR students should become wise, evidence-informed educators and disciples able to make classroom decisions.

1. **Practice for life, not tests.** Aim at disciplinary reasoning, professional competence, judgment, character, and discipleship; don't claim a quiz measures goodness.
2. **Build foundations until intuitive.** Vocabulary, concepts, retrieval, rapid predictions, and accurate automatic discrimination.
3. **Make misconceptions visible and correctable.** Identify plausible faulty mental models, explain why they fail, repair, then practice the correct distinction repeatedly.
4. **Scaffold early; challenge later.** Blocked guided practice first, then fading supports, interleaving, missing steps, and authentic transfer.
5. **Make practice compelling and economical.** Interesting, culturally varied, surprising, sometimes playful cases; every question earns student attention. Reduce irrelevant reading, especially for accessibility.
6. **Make learning visible without overstating mastery.** Practice feedback differs from homework completion. Students can test out, skip, revisit, and self-evaluate; dashboard language is 'some evidence of understanding,' never 'done forever.'

## Three instructional layers

- **Teaching / anchors:** Deliberately establish a canonical example, prototype, nonexample, contrast, and explanatory visual for high-leverage concepts. Test whether the anchor illuminates the mechanism without creating a new misconception. Coordinate prose and visuals; don't stack graph, equation, photo, and table by default.
- **Foundational engines:** Vocabulary & Concepts; Intuition & Fluency (including discrimination); Misconception Correction; Representation Translator (Rule of Four).
- **Application & judgment (later):** Authentic cases, evaluation of arguments and evidence, error analysis, missing-step challenges, decision-making with uncertainty, and transfer to economics or classroom practice.

**Spiral retrieval is shared infrastructure**, not a fifth required engine: brief opening review plus cumulative interleaved end practice where appropriate; tag concepts and return with varied representations and increased complexity. Align review spacing with homework/calendar rather than chapter order alone.

## Candidate foundational engine patterns

### Vocabulary & Concepts
- **Animated Match:** Six face-up term/meaning pairs; correct pairs briefly highlight/fade and disappear; remaining cards close gaps. Respect reduced-motion settings. Recognition is only the first step.
- **Definition Detective:** Sort into **A** (fully correct), **A−** (correct concept but missing one essential feature), **F** (fundamentally wrong or describes a different concept). Author unmistakable distinctions and feedback.
- **Find the Missing Piece:** Match six A− definitions to six missing ideas; avoid accidental duplicate answers unless reuse is explicitly allowed. Supported and optional independent repair.
- **Spot the Concept:** Match concepts to short, meaningful scenarios; later contrast plausible neighboring concepts.

### Intuition & Fluency
- **Rapid Sort / Flash Prediction:** One familiar context (e.g. coffee market), six cognitive decisions on one screen, few words, consistent response buckets, batch feedback; extra *fresh variants* for missed relationships. Block price predictions, then quantity, then mix.
- **Discrimination:** Yes/No/Depends, examples/nonexamples, categorization, and conceptual boundaries. 'It depends' requires explicit conditions, not a sophisticated-sounding escape.

### Misconception Correction
Two complementary moves: **careful conceptual change** (surface tempting error, explain, contrast visually, repair) and **rapid correction practice** (six varied classifications, targeted fresh variants, later spiral check). Example: a **shift in demand** versus **change in quantity demanded**. A successful yes/no judgment does not by itself prove a misconception is gone.

### Representation Translator
Practice translations among **story, graph, table, equation** (Rule of Four), in multiple directions, not merely displaying them together. Don't force all four when irrelevant. Label original curves **D/S** and new curves **D′/S′**; keep unchanged curve visible, use dashed new curve, reveal equilibria/answers in feedback. Graphs must be mathematically accurate and accessible. Graph Match can remediate rapid intuition errors.

## High-leverage question-type repertoire (not per-page quotas)

Match; classify/sort; flash prediction; example/nonexample; A/A−/F; missing-piece repair; select-all-that-apply; ordering/sequence; compare/contrast; graph/table/story/equation translation; find-the-error; repair reasoning; missing-step; explanation in own words; evaluate an argument; interpret evidence; authentic case; interleaved application. For each question, record **cognitive target, conditions/assumptions, plausible errors, feedback, accessibility, and a fresh transfer variant**. Reuse a small number of interaction interfaces across cognitive tasks.

## Aphorisms

Aphorisms are **conceptual anchors, not merely vocabulary** and not a fifth engine. Revisit by recall, interpretation, discrimination, application, qualification, and (optionally) explanation in students' own words. Preserve the approved aphorism wording. E.g. 'Profit is a flare': signals possible opportunities for value creation relative to costs, attracts resources/competition, and is imperfect where market prices omit social effects. Allow legitimate alternative interpretations and caveats.

## Student experience and implementation questions

- Six quick cognitive moves per batch is a promising default, not a universal dosage. Minimize repeated instructions and reading. One familiar scenario can support multiple moves; later vary contexts for transfer.
- Prefer sort buckets and drag-and-drop where useful, with equivalent tap-to-place and keyboard/screen-reader paths. Keep subtle animation and reduced-motion support.
- Feedback teaches mechanism; don't interrupt each flash decision with long explanations. Errors trigger targeted new items, not identical retries.
- Optional test-out; short diagnostics are evidence, not definitive mastery. Minimal dashboard distinguishes **homework submitted** from **understanding demonstrated** and supports student self-evaluation.
- Keep question bank tagged by concept, source chapter, cognitive task, misconception, difficulty, representation, feedback, and spiral eligibility. Preserve content/outcome alignment: AP Micro for Econ rigor, AP Psychology AAQ/EBQ for scientific rigor, EDCOR extends into classroom practice.
- Do not reuse copyrighted or secure external assessment questions without permission.

## AI feedback pilot — do not roll out before validation

**Use case:** An aphorism explanation box: 'What does this mean in your own words?' Give **2–3 concise sentences**: captured idea, missing/incorrect idea, one next step. Low-stakes formative feedback only; avoid false precision from 0–10 scores. Optional rubric-based self-check fallback.

**Pilot design:**
1. Choose 3–5 aphorisms representing straightforward, nuanced, and misconception-prone principles. Write instructor-approved rubrics: essential ideas, acceptable alternatives, common errors, limits, and exemplars.
2. Build a corpus of ~40–60 diverse student-style responses (brief but right, eloquent but wrong, partly correct, unconventional but defensible, adversarial).
3. Have instructor score independently; compare AI accuracy, misconception detection, calibration, consistency, and instructional usefulness. Explicitly inspect false criticism of good answers.
4. Test whether students improve on a *new related question* after feedback, not just a rewritten original.
5. Only then pilot an embedded box: textbook -> Cloudflare Worker (secret API key, rubric, rate limit, abuse controls) -> inexpensive model -> short feedback. No student names, no consequential grades, clear data notice, verify university policy and cost. Graceful non-AI fallback.

**Pilot success criterion:** Reliable, actionable feedback that supports learning and accepts legitimate phrasing; not mere numerical agreement or student delight. Log costs and errors without unnecessary identifying data.


## A possible three-tier architecture

| Tier | Aim | Representative tasks | Feedback/scaffolding |
|---|---|---|---|
| **1 — Foundational: knowledge, intuition, fluency** | Recognize, retrieve, discriminate, correct misconceptions, translate basic representations | Vocabulary Match, Definition Detective, Missing Piece, Spot the Concept, Rapid Sort, flash prediction, misconception flash practice, Graph Match | Fast low-friction batches; brief feedback; targeted new variants; optional test-out |
| **2 — Intermediate: guided and blocked application** | Reliably perform the actual moves of the discipline | Read/label a graph, fill a table, numeric entry, interpret data, guided calculations, manipulate a curve, complete a partially worked example, straightforward concept application | Block by skill; worked examples and faded hints; immediate step-specific feedback; independent attempts after guidance |
| **3 — Advanced: application and judgment** | Select, combine, justify, critique, and transfer ideas to unfamiliar real-world problems | AP Micro-style FRQs, AP Psychology Article Analysis Questions (AAQs), Evidence-Based Questions (EBQs), authentic classroom/economic cases, error analysis, missing-step problems, argument evaluation, evidence synthesis | Rubrics, model reasoning, targeted critique, consideration of assumptions/limits, optional AI-assisted formative explanation only after validation |

**Important:** These tiers describe cognitive demands, not a fixed sequence or a requirement to complete every activity. Students may test out of foundational work; difficulty and support should follow prior knowledge. Tier 2 deserves focused prototyping before scaling Tier 3. EDCOR advanced questions must culminate in decisions for classroom instruction, not simply knowing psychology.

### Tier 2 ideas worth prototyping

Build a reusable blocked-practice engine with consistent controls and optional scaffolding: (1) complete worked example; (2) partially completed problem; (3) independent version; (4) fresh transfer check. Candidate task families: graph reading and labeling, table completion, numerical calculations, equation completion, simple model manipulation, and direct classroom scenario diagnosis. Use targeted hints, clear assumptions, accessible non-drag alternatives, and concise feedback. Avoid assuming that every procedure needs all four stages.

### Tier 3 ideas worth prototyping

- **AP Micro FRQ pattern:** interpret/construct a graph, compute, predict a change, explain a mechanism, and justify with economic reasoning. Align with actual Econ 150 outcomes, not every AP unit.
- **AP Psychology AAQ pattern:** interpret a study's methods, variables, evidence, ethics, generalizability, and warranted implications.
- **AP Psychology EBQ pattern:** make a claim, integrate evidence from multiple research summaries, explain reasoning, acknowledge uncertainty.
- **EDCOR professional case:** diagnose classroom needs, choose an intervention, justify evidence, anticipate consequences, and reflect on limits and discipleship.
- **Additional high-leverage formats:** authentic cases, error analysis, critique/evaluate an argument, identify missing assumptions or steps, compare competing explanations, and multistep decisions with incomplete information.

## Candidate item-format library — ideas to test

Separate **cognitive operation** from **UI format**. Research and prototype formats for their instructional leverage, not novelty:

| Format | Best uses and cautions |
|---|---|
| Single-select MC; multiple response / select-all-that-apply | Precise misconceptions or complete sets; make distractors plausible and keys unambiguous |
| Animated term matching; card sort / drag buckets | Efficient associations, discrimination, categorization; equivalent tap/keyboard controls |
| Hotspot / click the region | Identify axes, graph features, diagram structures, evidence in a document; generous targets and accessible equivalents |
| Region shading / area selection | Consumer surplus, producer surplus, deadweight loss, feasible sets; accurate geometry, clear boundaries and alternative non-pointer interaction |
| Drag a point, curve, or label | Comparative statics, equilibrium, model manipulation; precise snap rules and keyboard support |
| Graph construction / graph match | Reading, producing, and translating graphical relationships; correct D/S and D′/S′ labeling |
| Table fill / spreadsheet-like entry | Marginal values, elasticities, experimental results; explicit units and tolerances |
| Numeric input / equation completion | Calculations without multiple-choice cues; equivalent answer formats and error-specific feedback |
| Ordering / sequencing | Causal chains, instructional processes; avoid false single-order assumptions |
| Highlight an error / annotate evidence | Find incorrect reasoning, identify study evidence, diagnose a misconception |
| Short text / own-words explanation | Retrieval, aphorism interpretation, mechanism explanation; rubric/self-check or validated AI feedback |
| Compare cases / classify examples and nonexamples | Distinguish concepts and boundary conditions |
| Prediction then reveal / interactive simulation | Intuition building; don't reveal answers before independent attempt |
| Confidence estimate / self-evaluation | Metacognitive calibration; not a mastery claim |
| FRQ / structured extended response | Multistep application and justification; rubric and model solution |
| Branching scenario | Professional/economic decisions and consequences; avoid arbitrary game outcomes |

**Questions to ask about any format:** Explicit learning objective, correct model, short and readable prompt, plausible mistakes, instructional feedback, mobile/keyboard/screen-reader accessibility, clear evidence limits, and measurable benefit relative to student time. Hotspots and shading must not require fine motor precision or color discrimination.

## Questions for auditing existing exercises

Inventory and evaluate what already exists. Initial Econ repository inspection identified substantial homework/skill-map prototypes in **Chapters 11 and 12**, including checkpoint practice and test-out; other chapters have expandable quick checks and retrieval prompts, and Chapters 3–4 contain embedded iframes. Locate the EDCOR experiments before drawing conclusions about reuse. Audit instructional value, accessibility, feedback, persistence, complexity, and consistency. Mark **keep / improve / adapt / retire**. Do not duplicate working infrastructure or treat raw HTML counts as proof of usability.

## Working hypothesis: representation-specific practice

**Current working hypothesis: Econ and EDCOR do not share one Tier 2 instructional engine.** Share UI components, item-bank infrastructure, accessibility and feedback patterns, but tailor the *cognitive moves* to course outcomes. Econ emphasizes reading/completing tables, graphs and equations, calculations, comparative statics and economic decisions. EDCOR emphasizes classroom/student-work observations, research evidence, instructional diagnosis, selection and justification of classroom action, and evaluation of consequences. Avoid forcing EDCOR into graph/table-first Econ practice.

**Rule of Four is a fluency goal, not a screen-layout mandate.** Evidence on multiple external representations supports coordinating representations and cultivating translation and sense-making; it does not imply every question should simultaneously display story, table, graph and equation. Too many representations can introduce unnecessary cognitive load or reveal the answer. The research does not establish this exact three-mode UI as a uniquely optimal sequence.

- **Connect (supported):** Show aligned table and graph together, with corresponding quantities/points deliberately highlighted. Explain *why* they represent the same mechanism.
- **Translate (independent):** Supply one representation and require a second—table to graph **and** graph to table, story to graph, equation to table, etc. Keep the target representation hidden until students attempt it.
- **Choose (strategic):** In more demanding tasks, select the appropriate representation for a purpose and justify the choice.

**MRP Tier 2 prototype revision:** Keep the production table persistent in calculation mode; let students enter missing MP/MRP and select the last worthwhile hire directly. An optional worked connection view shows the matching MRP graph and highlights corresponding table/graph entries. A separate graph-to-table mode presents the graph as the source for reading values (not the pre-completed table). Do not show the graph as an answer key during independent calculation. Use ten or more checked parameter sets or authored variants, targeted fresh retries, optional hints, and a low-friction single-screen interface. The first ten variants are a content bank, not a requirement to do all ten.

**Progress/evidence:** A small vertical bar tracks practice attempts or homework progress, separately from performance. Use **Not yet assessed**, **Practice recommended**, **Understanding demonstrated**, and a carefully qualified gold **Likely mastered** *only* for strong independent advanced FRQ-like transfer plus other evidence (ideally delayed). No current quick check establishes durable mastery. Offer short skills-based test-out on fresh cases, and keep homework submission distinct from understanding indicators.

**Specific QA issues:** Check hiring decisions at MRP = wage; explicitly state price-taker/constant wage assumptions; keep discrete worker MRP points distinct from a continuous interpolated curve; verify chart scales and labels; provide accessible alternatives for graph manipulation; ensure entering and changing responses cannot double-count attempts. Compare novice and advanced students for comprehension, time, and delayed retention.

## Current brainstorming: possible pilots

These are concrete ideas worth testing, not commitments to build or standardize.

### Econ: a possible MRP Tier 2 pilot

One promising pilot would move through **Read → Construct → Reason economically**:
read a discrete marginal revenue product graph; construct a table from a graph or a graph from a table; then make and justify a hiring decision as wages or output prices change.

We might explore 10+ validated variants, targeted feedback, a small progress indicator for attempts rather than mastery, and a fresh integrated test-out. “Connect” views could show linked representations as optional scaffolding, while independent translation would hide the target representation until the student attempts it.

### EDCOR: a possible hidden curriculum of effective learning

Another promising direction is to let students repeatedly encounter retrieval, spacing, feedback, worked examples, useful representations, and evidence-informed judgment while learning course content. The goal would be to model and practice these ideas without turning them into slogans or a second lecture about study skills.

Highlighting and rereading would be treated with nuance: they may help focus or organize attention, but by themselves they are generally weaker than retrieval and distributed practice for durable learning.

### Possible EDCOR practice families

Worth exploring:
- noticing diagnostically relevant evidence in student work or classroom cases;
- distinguishing forgetting, nonunderstanding, motivation, attention, and performance;
- choosing and refining a teaching move;
- sequencing a practice schedule, feedback cycle, or worked-example fade;
- interpreting results while acknowledging limits and competing explanations.

These should remain distinct from the Econ graph/table practice engine even if the two books share technical components.

### Possible integrated test-out

A future EDCOR test-out might present a fresh classroom situation and student evidence, then ask students to identify the evidence, construct an actionable learning plan, justify the choice, anticipate an outcome, and distinguish competing explanations. This is a hypothesis to test, not a required assessment format.

## Homework test-out and weekly quiz design

- **Econ test-out decision.** The common assessment is one-shot and proctored. A score of **10/10** on that attempt earns full credit for the homework covered by the quiz. Students below the threshold can complete the regular homework. Plan the test-out window so there is time to do that work after receiving the result.
- **Learning test-out decision.** A qualifying score on the **first attempt** of the weekly quiz can exempt the student from the homework for the chapter it covers. Later attempts can improve the quiz score under the course's repeat-to-target model. Exemption eligibility closes after the first attempt. Use feedback between attempts and comparable fresh questions. Set the qualifying score before the pilot.
- **Weekly quizzes in both courses.** Match the learning targets and level of thinking that students practiced. Use fresh questions that change the case, data, or representation while keeping the skill and demand comparable. If students get different forms, draw by concept and level of demand so the forms cover comparable work.
- **What mastery looks like in homework.** Use fresh checks during ordinary practice to show which concepts students can apply independently and which to revisit. The dashboard can record how homework was completed, including an earned test-out, alongside evidence by concept and the graded weekly quiz result.
- **Delivery question.** Confirm how to record a chapter exemption and align the quiz and homework deadlines in each course.

## Working design insight: blocked practice, then interleaving (2026-10-31)

**Core hypothesis to preserve for both books:** Give students abundant, approachable chances to practice *one specific distinction or procedure* with feedback, then offer mixed/interleaved practice where they must decide **which** idea or tool applies. Make the transition visible, optional, and responsive to students' needs. The current Econ Chapter 16 pilot's **Mix it up** versus focused practice-style choice is a promising interface; it is a pilot to evaluate, not a mandatory pattern or a validated algorithm.

**Blocked practice (focus on one thing):** Students deliberately choose a target such as property-rights classification, definition precision (A/A−/F), recognizing public versus common goods, or correcting one common reasoning error. Keep enough fresh variations for repeated, successful discrimination and targeted correction. This can lower the initial burden of deciding *what kind of problem it is* while the student learns the underlying move.

**Interleaved practice (mix it up):** Once some basic familiarity develops, mix concepts, problem types, representations, and plausible distractors so students must **identify the appropriate tool** before using it. Interleaving should be thoughtfully sequenced, not purely random; avoid repetitive streaks and irrelevant switching. Mix across different concepts as well as within a concept when enough material has been learned. A student may choose interleaving early, or return to blocked practice if mixed work exposes a gap.

**Instructional distinction:** Rotating *interaction formats* (flashcards, sorting, missing piece) while testing the same concept is varied practice, not necessarily concept interleaving. Genuine interleaving requires discriminating among multiple relevant categories, procedures, or concepts without being told which one applies. This distinction matters for both the item bank and claims about learning benefits.

**Student-facing language to test:** “Focus on one skill” and “Mix it up” may be clearer than technical vocabulary alone. Optionally label them **Blocked practice** and **Interleaved practice** in small explanatory text so EDCOR students learn the pedagogy they are experiencing. Avoid requiring students to learn jargon before they can use the practice. Brief explanations: “Focus: repeat one kind of problem until it feels more comfortable” and “Mix: choose among ideas and strategies in varied situations.”

**Self-assessment and support:** Periodically ask “Can I explain this without hints?” or “Would I like more focused practice, mixed practice, or a harder challenge?” Encourage voluntary return to targeted items and suggest consulting the instructor or TAs when repeated attempts and explanations do not resolve confusion. **Feeling confident is not the same as verified mastery.** Use accuracy on fresh, different problems and delayed mixed review as additional evidence, while letting students decide what to practice next.

**Research-informed caution:** Blocked practice can facilitate initial acquisition and fluency; interleaving often improves discrimination and longer-term retention in suitable domains, but results vary with task, prior knowledge, spacing, difficulty, and how students compare examples. Neither “always block until mastery” nor “interleaving is always superior” is an evidence-supported universal rule. Some students may benefit from comparisons early in learning. Prototype sensible transitions and monitor transfer, burden, and student experience rather than enforcing a fixed threshold.

**Do not modify** the in-progress Econ 15 or Econ 16 pilot as part of recording this idea. Any later UI change should be evaluated separately.

## Agreed next architecture: shared banks and exam-prep views (2026-10-31)

**Decision:** Author one high-quality, reusable question bank per chapter, stored as data apart from chapter prose and presentation logic. A single practice renderer may use the same bank in an end-of-concept checkpoint or in a dedicated **Quiz / Exam Prep** view. Do not duplicate question wording across separate page-specific banks.

**Build order (incremental, Chapter 16 first):**

1. Define a minimal stable bank schema and validation: item ID, originating chapter/concept, tier, cognitive target, interaction type, prompt, correct response or scoring criteria, specific feedback, and an **exam-prep eligible** flag or designation. Keep exact labels and authoring workflow simple. Version and review content in GitHub.
2. Extract and **quality-audit** Chapter 16's current items into its own bank: check alignment with the *revised four-concept chapter*, economic accuracy, realistic distractors, ambiguity, feedback, repeated or overly easy items, and support for advanced reasoning. Preserve student-facing functionality while refactoring; do not automatically promote every prototype item as validated.
3. Build a small **Quiz / Exam Prep** page that pulls only approved higher-level items from this bank (generally Tier 2 challenging application and Tier 3 independent transfer, including rubric-backed FRQs). This is a practice tool, not a promise of exact graded exam questions. Include concept references or links back to foundational chapter checkpoints when students need a refresher.
4. Pilot both views with students and revise before extending to another chapter. Expand bank coverage chapter-by-chapter rather than retrofitting the entire textbook at once.

**Important distinctions:** AP-level *cognitive demand* is not synonymous with “every Tier 3 item,” and a difficult applied Tier 2 item may qualify. Exam-prep eligibility should be an editorially reviewed property, not a naive tier cutoff. Include multiple representations and independent reasoning as appropriate to the discipline. The chapter's existing FRQs can serve as useful candidates but require alignment and scoring review.

**Not now / explicitly deferred:** individual mastery scoring, confidence-based mastery claims, personalized question scheduling, adaptive item selection, a sophisticated difficulty algorithm, spaced-repetition scheduling, cross-device history, and fully automatic spiral-bank routing. Future cross-chapter spiral review should reuse these banks by reference, not embed old banks into newer chapter HTML. These are future options, not prerequisites for the two near-term deliverables.

**Scope guard:** This section records the architecture and next priorities; it does not authorize replacing or modifying the existing Econ 15 or Econ 16 pilot chapter while instructor testing continues.

## Foundational practice blueprint and stopping rule (2026-10-31)

**Agreed addition to the two-step backward-design plan:** Design foundational practice for *skill coverage*, not arbitrary counts of items or question types. Decide what students need to know and do in each concept, what errors they need to discriminate, and which interaction types best support each skill. The formats are means, not quotas.

### Step 1: skill-to-format coverage map

For every concept, specify:
1. **Knowledge targets:** terminology, conceptual distinctions, key relationships, and representations worth retrieving without hints.
2. **Performances:** classify, retrieve, explain, calculate, interpret a graph or table, construct or translate a representation, choose an appropriate tool, or correct an error—**only where relevant**.
3. **Misconceptions and transfer:** realistic traps and fresh scenarios that distinguish actual understanding from memorized phrasing.
4. **Appropriate formats:** select from the format library (matching, flashcards, sorting, Definition Detective A/A−/F, Missing Piece, rapid predictions, error repair, graph/table reading or construction, calculations, explanations). Do **not** require a format merely because the engine supports it.
5. **Evidence and feedback:** specify what a successful independent response looks like and how misses are corrected with another distinct example.

### Step 2: foundational completion gates

A concept's foundational bank is adequate for a strong pilot when:
- Every **essential** knowledge and procedural skill is represented by at least one independently answered practice path; any essential representational skill (e.g., reading graphs, translating tables) is practiced in its appropriate representation.
- Important confusable concepts and common misconceptions have **discrimination** opportunities, not just definition recall.
- Every core skill has **several substantively different examples** with correct keys, meaningful feedback, and enough variation to make repeat practice useful. There is **no universal item minimum** and no requirement to implement each format.
- The combination of activities tests both recognition and appropriate independent use where appropriate; reviewing the coverage map reveals **no material blind spots or redundant format-only padding**.
- Human review verifies technical correctness, accessible interaction, plausible distractors, and concept alignment; a small student test uncovers no unresolved serious confusion.
- The concept can hand students toward challenging Tier 2 and Tier 3 application without the foundational bank giving away the answers. Students may still choose any tier or skip ahead.

**Stopping rule:** stop authoring foundational formats when the skill-to-format matrix is covered and tested to the agreed standard, *even if another clever format is possible*. Add an item or format only when it addresses a demonstrated learning gap, misconception, representational requirement, insufficient variety, or accessibility problem—not to increase counts.

**Chapter 16 illustration (proposed coverage, not validation findings):**
- Markets Are Built: institutional vocabulary, ownership/enforcement/entry distinctions, identify missing institutional conditions and causal effects.
- Property Rights: recall and discriminate use/exclude/transfer/enforce, identify uncertain titles and rights, diagnose conflicts.
- Corruption: inclusive/extractive discrimination, corruption vs ordinary costs, transaction-cost reasoning, interpreting correlations without causal overclaim.
- Public Goods and Common Resources: rivalry/excludability, four-cell grid classification, context dependence (e.g. congestion), free riding vs depletion, provider-versus-property confusion. The *four-goods matrix* is an essential representation here; graph manipulation and numeric calculation are **not** compulsory elsewhere in this chapter.

**Separate from assessment blueprint:** Chapter-end exam-level item targets and FRQ review measure independent integrated reasoning. Foundational coverage is judged by skill/representation coverage and instructional quality, not by a fixed number of question types or by the advanced-bank quota.

## Possible next experiments

1. Instructor review of this playbook and prototype examples.
2. Pilot the aphorism AI feedback rubric on a small response corpus.
3. Refine the four foundational engines; test accessibility and delayed transfer.
4. Build a chapter-level pattern gallery and minimal spiral/dashboard proof of concept only after quality is established.

## Textbook reader and practice analytics brainstorm

**Working notes for both books, December 6, 2026.** The central question is what happens when a student encounters a concept, gets stuck, seeks help, and tries again. Preserve a wide range of possible signals for later discussion. The first-semester proposal is to use reading activity descriptively and base homework evidence on submitted practice and written work. Completion rules, collection scope, and rollout timing are open decisions.

Reader pilots: [Learning Chapters 1–2](https://github.com/bpacini-alt/edcor-310-textbook/pull/224) and [Econ Chapters 0–1](https://github.com/bpacini-alt/Econ-150-textbook/pull/277).

### Reading, navigation, and help

| What we might observe | What it could help us learn |
| --- | --- |
| Time a chapter is open, visible time with recent interaction, visible quiet time, and audio playback time | How students divide a chapter into sittings, where they pause, and how different definitions of active time change our conclusions. |
| Which sections entered the viewport, stayed visible, were passed over quickly, or were revisited | Which parts students have an opportunity to encounter and where they tend to stop or look back. |
| Entry through the contents drawer, search, a direct chapter link, Practice, or feedback on a missed item | Whether students use a chapter as a lesson, a reference, or a place to get unstuck. |
| Returns later in the day, on a later day, before a quiz, or directly after feedback | How spacing, rereading, and targeted review relate to performance on a fresh question. |
| Mental-anchor image visible, context opened, or image revisited | Who encountered the anchor. A later prompt about its meaning can test recall and application. |
| Worked example opened, graph manipulated, callout expanded, definition revisited, or resource followed | What students reach for when they need help. A related question can show whether the help coincides with better performance. |
| Listen, text-only, and Focus mode selection or switching, audio start and resume, embedded media progress where available | Which options students use and where particular chapters or devices make them more valuable. |
| Search with no results, results opened, repeated searches, and resource links followed | What students have trouble finding and where search, labels, or resources need work. Start with result counts and destinations. |
| Broken links, loading errors, ratings, bug reports, or an optional “I’m stuck” or “this helped” response | Whether a trouble spot is worth reviewing for wording, teaching, assessment, or technical problems. |

Keep time categories separate so different thresholds can be tested later. Quiet visible time includes plausible reading and thinking as well as time away. Section exposure measures an opportunity to read. Audio is a separate signal and can continue while a tab is hidden. [Page visibility](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API) · [Viewport intersection](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) · [Time-on-task estimation study](https://doi.org/10.18608/jla.2015.23.6)

### Practice, feedback, and later learning

| What we might observe | What it could help us learn |
| --- | --- |
| Item shown, started, submitted, or abandoned, plus concept, item version, tier, response time, and outcome | Where students encounter friction and whether a pattern belongs to one item version or appears across examples. |
| First answer, distractor or misconception tag, optional confidence, same-item retry, and first attempt on a fresh variant | Which misconceptions persist, how students use feedback on a retry, and whether improvement carries over to a new example. |
| Hint or explanation opened, linked section revisited, and next item attempted | Which forms of help students seek and how they do afterward. |
| Tier changes, blocked versus mixed practice, Readiness Check streaks and restarts, and decisions to move on | How students respond to challenge and where they resume or get stuck. |
| Written response attempted, rubric opened, self-check or revision completed, and possible later rubric result | Whether students can explain their reasoning and improve it after self-review. Timing and progress records can use milestones without storing response text by default. |
| Pacini’s Mini Paninis earned, balance opened, and practice that follows | Whether the reward is associated with trying fresh or harder items, persisting, or sticking to familiar tasks. |
| Fresh retrieval prompts days later, transfer examples in later chapters, or matching quiz items if a future connection is approved | Which concepts students retain and can apply in a new context. |

The Learning pilot already produces browser events with concept, item version, tier, attempt, correctness, response timing, and misconception tags when available. Reuse that event stream as the starting point for any future persistence work. [Practice event recorder in the Learning pilot](https://github.com/bpacini-alt/edcor-310-textbook/blob/379a613b10bf7c538bed763070a1cc17f7283ae4/etb-live/practice/pp-core.js)

### First reports and questions to test

1. **Concept recovery.** For each concept, report the most common first mistake, what students did next, and how they did on the next fresh item. Include the count with a follow-up attempt so the result is interpretable.
2. **Revision candidates.** Look for a recurring mistake across multiple items alongside repeated visits to a relevant passage. Inspect the wording of both the passage and the items before deciding what to revise.
3. **Placement and help.** Explore embedded versus tab-based practice and what students do after opening examples, hints, or feedback. Consider comparing students with similar starting errors and testing a change in placement for a few concepts. Students who choose to seek help can differ in prior understanding and difficulty.
4. **Mental anchors and spacing.** Try a brief delayed recall or transfer prompt and see whether outcomes vary with exposure, revisits, or spacing. Use a small cohort to choose questions for follow-up across terms.
5. **Student progress export.** Explore a by-concept record of submitted practice, revisions, and later successes that a student and instructor could review together at the end of the semester.

### First capture proposal and decisions to revisit

- Start with chapter visits, section exposure and revisits, reading mode changes, deliberate opens of examples and resources, and the existing practice events. Use compact summaries per visit or section for time and coverage.
- Use stable book, chapter, section, concept, and item IDs and record content versions. Keep enough sequence information to connect a missed item, the help used, and the next fresh attempt across visits. Use an event ID if submissions are synced so retries can be deduplicated.
- Use a pseudonymous learner key for analysis. Keep the identity link private for progress recovery and authorized individual exports. Decide access, student notice, and retention together with any decision to collect or persist student records.
- Revisit confidence prompts, search details, media events, written-work evidence, quiz linkage, and experiments once the first reports clarify which questions are worth pursuing.

### Signed-out reminder when account recording is available

- Save reading and practice activity to the course record only while the student is signed in. Keep the textbook and practice available to guests. Ratings and bug reports remain their own deliberate submissions.
- Try a dismissible reminder after **30 seconds of visible reading** once the reader confirms the visitor is signed out. If the visitor starts practice sooner, show the reminder before their first attempt. Show it once per guest browser session across chapter navigation.
- **Suggested copy:** “You’re using the textbook as a guest. Your course record only includes reading and practice you do while signed in.” Offer **Sign in** and **Continue as guest**.

### Reader pilot follow-ups

The initial reader rollout covers Econ Chapters 0–1 and Learning Chapters 1–2. Work from the chapter builds linked above when reviewing issues from the pilot.

| Follow-up | What to revisit |
| --- | --- |
| Navigation and search | Search currently covers the open chapter. Revisit whole-book search and consider a direct Home link in the drawer if readers need it. Book Contents links to Home today. |
| Opening and image context | The compact header omits Econ Chapter 1’s old summary line. Its full 47-word image caption is flagged for a wording pass. Check the image, fade, and slower desktop scroll across future chapter openings and check reduced-motion behavior. |
| Report and Rate | Recheck production delivery from a real submission or an authorized test. Preview verification used synthetic responses. Confirm reports reach the private feedback repository and ratings use the expected book, chapter, and term. |
| Chapter practice and homework | Review the draft Learning Chapter 1–2 concept banks and Readiness Checks for alignment, feedback, and FRQ coverage. Set a practical homework finish line, the Learning first-attempt exemption threshold, and how exemptions are recorded. The quiz decisions are in the [homework and weekly quiz section](#homework-test-out-and-weekly-quiz-design). |
| Dashboard and Mini Paninis | The pilot shows browser-local practice counts and experimental points. Revisit the proposal to reward fresh Tier 3 successes and rubric-backed FRQs. Keep homework completion, concept evidence, and growth visible in the dashboard. |
| Sign-in and analytics | Test account access and cross-device recovery before recording real practice. Build the guest reminder with sign-in, then decide the first capture, instructor export, access, and retention. |
