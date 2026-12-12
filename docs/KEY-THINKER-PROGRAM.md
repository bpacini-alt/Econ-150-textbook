# Key Thinker program (both books)

Started December 12, 2026. This is the cross-book plan for the **Key Thinker** cards: which thinker each chapter gets, which portraits exist, and how new portraits come in. The card design is the prototype in [`textbook-box-previews/key-thinker-box.html`](textbook-box-previews/key-thinker-box.html), logged in the [box master tracker](TEXTBOOK-BOX-TYPES-TRACKER.md).

## Rules

- **Goal: one thinker per chapter**, wherever a name earns it. A chapter gets a card only when a person's name is part of the idea it teaches (Erikson's stages, the Coase theorem). If none earns it, the chapter gets none. Don't force one.
- **A deliberate pair is allowed** when a chapter sets two voices against each other (Econ 19: Pigou and Coase). Pairs are the exception.
- **One card per person per book**, in the chapter that first leans on them. Later chapters link back.
- The card counts as one of the chapter's three to five callouts and follows the box master's spacing rules.
- **Econ balance:** keep pro-market and market-critical voices roughly even across the book, with pro-market voices in the first half and market-critical voices in the second (see the Econ section).
- Every portrait carries a small credit line. AI-generated portraits say "Portrait: AI-generated sketch."

## How portraits come in

ChatGPT (or anyone helping) makes the images. Claude turns them into the cards.

1. **Make one portrait per person**, one image per file. Separate files are easier than sheets, which have to be cut apart.
2. **Keep the style the same for everyone.** Use the same prompt for every image. Benjamin's first six (Friedman, Sowell, Bastiat, Akerlof, Stiglitz, Acemoglu) set the look: a graphite pencil portrait, head and shoulders, fine cross-hatching, warm off-white paper, no color, no text, no border, face centered. *Benjamin: paste the exact prompt you used here, so every batch matches.*
3. **Name each file by its slug** from the tables below (`skinner.png`) and save it as PNG, at least 1024 px on the short side.
4. **Put the files in `thinker/photos/`** in the Econ 150 repository, for both books for now, on a branch with a pull request titled `Key Thinker portraits: <names>`. Don't push to `main`.
5. **Add one entry per image to `thinker/photo-credits.json`**, following the six existing entries. For AI images, the credit is "Portrait: AI-generated sketch."
6. **Benjamin checks each face** against a real photo before it goes in. AI likenesses drift.
7. **Claude runs** `python3 thinker/sketch_portrait.py <slugs> --sketched`, which crops, tints, and circles each image so the set matches. Then Claude builds the cards.

When the cards move into the books, the converter becomes a shared tool with identical copies in both repositories, like `aphorism/`. Then Learning portraits move to the EDCOR 310 repository.

## Learning (EDCOR 310) — picks

Status: **Built** = card exists in the prototype. **Have portrait** = image is in `thinker/photos/`. **Need portrait** = ask for one. **Gap** = no card yet. "Also in the chapter" lists other named thinkers, most-mentioned first.

| Ch | Chapter | Card | Status | Also in the chapter |
|---|---|---|---|---|
| 1 | The Purpose of Education | Benjamin Bloom | Need portrait | Willingham, Taleb, Rosenthal |
| 2 | Cognitive Biases | Daniel Kahneman (decided Dec 12) | Need portrait | Lewis, Haidt, Bloom |
| 3 | An Introduction to Empiricism | Stanley Milgram | Need portrait | Asch, Zimbardo, Freud, Skinner |
| 4 | Evidence-Based Practice | John Hattie | Need portrait | Posner, Bandura |
| 5 | Statistical Significance | — | Gap | No named thinkers |
| 6 | Practical Significance | Jacob Cohen | Need portrait | Hattie |
| 7 | Mental Health | — (Haidt's card links back) | Gap | Haidt |
| 8 | Positive Psychology | Martin Seligman | Need portrait | Csikszentmihalyi, Aristotle |
| 9 | Parenting | Diana Baumrind | Need portrait | Bowlby, Bouchard, Ainsworth, Harris |
| 10 | Child Development | Jean Piaget | Need portrait | |
| 11 | Constructivism | Jerome Bruner | Need portrait | Piaget, Posner, Vygotsky, Engelmann |
| 12 | Social Learning Theory | Albert Bandura | Need portrait | Vygotsky (13 mentions), Rosenthal |
| 13 | Adolescent Development and Moral Foundations | Jonathan Haidt (decided Dec 12) | Need portrait | Kohlberg (20 mentions), Gilligan, Freud, Elkind |
| 14 | Identity and Identity Formation | Erik Erikson | **Built** · Need portrait | Steele, Marcia, Cooley, McAdams |
| 15 | Personality Theory | — | Gap | Hudson |
| 16 | Agency and Self-Belief | Carol Dweck | Need portrait | Seligman, Baumeister, Maier, Libet |
| 17 | Anthropology & Culture | Solomon Asch | Need portrait | Miner, Bellah (Asch is also in Ch 3) |
| 18 | Belonging, Social Structure & Tribalism | Muzafer Sherif | Need portrait | Durkheim, Tajfel, Allport |
| 19 | Extrinsic Motivation & Behaviorism | B. F. Skinner | Need portrait | Pavlov, Watson |
| 20 | Intrinsic Motivation | Abraham Maslow (decided Dec 12) | Need portrait | Pink, Deci, Ryan |
| 21 | How the Brain Learns, Part I | John Sweller | Need portrait | Fryer, Willingham, Miller, Diamond |
| 22 | How the Brain Learns, Part II | Robert Bjork | Need portrait | Miller, Ebbinghaus, Dunlosky |
| 23 | Intelligence & IQ | James Flynn | Need portrait | Spearman, Gardner |
| 24 | Learner Differences | Howard Gardner | Need portrait | Willingham |
| 25 | The Research-to-Practice Gap | Ignaz Semmelweis | Need portrait | Hattie, Posner, Feynman, Boser |
| 26 | The Grand Adventure, Reprise | Raj Chetty | Need portrait | Lickona, Palmer, Aristotle |

Big names with no card yet: Vygotsky (Ch 12), Kohlberg (Ch 13), and Willingham (Ch 1, 21, 22, 24).

## Econ 150 — picks

**Placement rule (Benjamin, December 12, 2026):** pro-market voices go in the first half of the book (Units I–II, "The Case for the Market" and "The Logic of Competition," Chapters 1–14). Market-critical voices go in the second half (Units III–IV, "The Critique of the Market" and "When Competition Breaks Down," Chapters 15–26). A pro-market voice appears in the second half only as half of a pair, where the chapter itself stages the debate (Coase in 19, Stigler in 22, Smith in 26).

Lean is the draft placement on the pro-market to market-critical map. Benjamin signs off on every placement. Balance: first half, 8 pro-market and 1 center; second half, 8 market-critical, 3 pro-market (each in a pair), and 3 center or no side.

| Ch | Chapter | Card | Lean | Status | Also in the chapter |
|---|---|---|---|---|---|
| **Unit I** | **The Case for the Market** | | | | |
| 1 | Thinking Like an Economist | Thomas Sowell | Pro | Have portrait | Bastiat, Tullock, Okun, Rawls, Nozick, Caplan |
| 2 | Consumer Choice | — | | Gap | Smith, Jevons (once) |
| 3 | Supply and Demand I | Friedrich Hayek | Pro | Need portrait | Smith, Marshall |
| 4 | Supply and Demand II | — | | Gap | Veblen, Giffen |
| 5 | Trade, Specialization, and Efficiency | David Ricardo | Pro | Need portrait | Friedman, Sowell, Smith, Krugman |
| 6 | Welfare Analysis | Vilfredo Pareto | Pro (draft) | Need portrait | Friedman, Smith, Pigou, Stiglitz |
| 7 | Taxes, Subsidies, and Incidence | Arthur Laffer | Pro | Need portrait | Friedman |
| 8 | Gains from Trade | Frédéric Bastiat | Pro | Have portrait | Friedman, Acemoglu, Autor |
| **Unit II** | **The Logic of Competition** | | | | |
| 9 | Firm Model I: Costs | William Baumol | Center | Need portrait | |
| 10 | Firm Model II | — | | Gap | No named thinkers |
| 11 | Firm Model III | — | | Gap | No named thinkers |
| 12 | Factor Markets | — | | Gap | Smith (once) |
| 13 | Labor Markets and Discrimination | Gary Becker | Pro | Need portrait | Card, Spence |
| 14 | Free Market Prescription for Poverty | Milton Friedman | Pro | **Built** · Have portrait | Hamilton, Logan, Okun, Galbraith (aphorism), Stigler |
| **Unit III** | **The Critique of the Market** | | | | |
| 15 | Elasticity | Thorstein Veblen | Critical | Need portrait | Giffen, Sowell, Marx |
| 16 | Institutions | Daron Acemoglu | Center | Have portrait | Romer, de Soto, Coase |
| 17 | Externalities | — | | Gap | No named thinkers |
| 18 | Tragedy of the Commons | Elinor Ostrom | Center | Need portrait | Hardin |
| 19 | Taxes, Subsidies, and Incentives | A. C. Pigou and Ronald Coase, a pair | Critical / Pro | **Built** · Need portraits | Buchanan, Tullock, Hayek. The prose names only "Pigouvian," never Pigou himself, so his card does that work. |
| 20 | Economics of Healthcare | Kenneth Arrow and George Akerlof | Critical / Critical | Akerlof **Built** · Arrow need portrait | Stiglitz, Spence, Friedman, Sowell |
| **Unit IV** | **When Competition Breaks Down** | | | | |
| 21 | Monopoly | — | | Gap | No named thinkers |
| 22 | Addressing Market Power | Joseph Stiglitz and George Stigler, a pair | Critical / Pro | Stiglitz have portrait · Stigler need portrait · needs a short Stiglitz passage | Schumpeter, Friedman, Tullock |
| 23 | Monopolistic Competition | John Kenneth Galbraith | Critical | Need portrait · needs a short passage | Chamberlin (alternate) |
| 24 | Oligopoly, Cartels, and Collusion | John Nash | No side | Need portrait | Cournot, Bertrand |
| 25 | Behavioral Economics | Richard Thaler | Critical | Need portrait | |
| 26 | The Case for (and Limits of) Markets | Adam Smith and Michael Sandel, a pair | Pro / Critical | Need portraits | Simon |

Notes on the Econ picks:
- **Moves from the earlier draft:** Veblen from Ch 4 to Ch 15 (Veblen goods show up in both); Stiglitz from Ch 6 to Ch 22; Pareto takes Ch 6, where "Pareto efficient" is a named idea mentioned 11 times. Hamilton loses his card and stays in the Ch 14 prose.
- **Ch 22 pair:** Stiglitz (market power is growing and needs checking) against Stigler (regulators get captured by the industries they regulate). Students mix up the two names, so the pair also gives the "How to remember" line something to do. Ch 22 doesn't mention Stiglitz yet, so it needs a short passage.
- **Ch 20 has two market-critical cards.** Arrow's 1963 paper is the chapter's "special home," and Akerlof's lemons model is its core idea.
- **Galbraith in Ch 23** needs a short new passage on his "dependence effect" (advertising creates the wants it then satisfies).
- **Ideas for the gaps** (each would need new text): Jevons for Ch 2 (marginal utility) and Alfred Marshall for Ch 4 (supply and demand as a pair of scissors), both first-half pro-market or neutral; Joan Robinson for Ch 21 (price discrimination), a second-half market-critical voice; John Bates Clark for Ch 12 (marginal productivity).
- **The risk with the split:** students could read Units I–II as "economists agree markets work." Every card's mini map shows where the critics sit, and the unit titles already promise the critique, so the debate is visible before it arrives.

## Portraits to request (next batch)

**Learning (23):** bloom, kahneman, milgram, hattie, cohen, seligman, baumrind, piaget, bruner, bandura, haidt, erikson, dweck, asch, sherif, skinner, maslow, sweller, bjork, flynn, gardner, semmelweis, chetty

**Econ (17):** hayek, ricardo, pareto, laffer, baumol, becker, veblen, ostrom, pigou, coase, arrow, stigler, galbraith, nash, thaler, smith, sandel

**Already have (6):** friedman, sowell, bastiat, akerlof, stiglitz, acemoglu

Drop anyone Benjamin swaps out in the tables above.
