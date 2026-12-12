# Key Thinker program (both books)

Started December 12, 2026. This is the cross-book plan for the **Key Thinker** cards: which thinker each chapter gets, which portraits exist, and how new portraits come in. The card design is the prototype in [`textbook-box-previews/key-thinker-box.html`](textbook-box-previews/key-thinker-box.html), logged in the [box master tracker](TEXTBOOK-BOX-TYPES-TRACKER.md).

## Rules

- **Goal: one thinker per chapter**, wherever a name earns it. A chapter gets a card only when a person's name is part of the idea it teaches (Erikson's stages, the Coase theorem). If none earns it, the chapter gets none. Don't force one.
- **A deliberate pair is allowed** when a chapter sets two voices against each other (Econ 19: Pigou and Coase). Pairs are the exception.
- **One card per person per book**, in the chapter that first leans on them. Later chapters link back.
- The card counts as one of the chapter's three to five callouts and follows the box master's spacing rules.
- **Econ balance:** across the book, keep pro-market and market-critical voices roughly even.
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

Lean is the draft placement on the pro-market to market-critical map. Benjamin signs off on every placement. Current balance: 10 pro-market, 9 market-critical, 4 center or no side.

| Ch | Chapter | Card | Lean | Status | Also in the chapter |
|---|---|---|---|---|---|
| 0 | Algebra Review | — | | Gap | No named thinkers |
| 1 | Thinking Like an Economist | Thomas Sowell (decided Dec 12) | Pro | Have portrait | Bastiat, Tullock, Okun, Rawls, Nozick, Caplan |
| 2 | Consumer Choice | — | | Gap | Smith, Jevons (once) |
| 3 | Supply and Demand I | Friedrich Hayek | Pro | Need portrait | Smith, Marshall |
| 4 | Supply and Demand II | Thorstein Veblen | Critical | Need portrait | Giffen |
| 5 | Trade, Specialization, and Efficiency | David Ricardo | Pro | Need portrait | Friedman, Sowell, Smith, Krugman |
| 6 | Welfare Analysis | Joseph Stiglitz | Critical | Have portrait | Friedman, Smith, Pigou, Mankiw |
| 7 | Taxes, Subsidies, and Incidence | Arthur Laffer | Pro | Need portrait | Friedman |
| 8 | Gains from Trade | Frédéric Bastiat (decided Dec 12) | Pro | Have portrait | Friedman, Acemoglu, Autor |
| 9 | Firm Model I: Costs | William Baumol | Center | Need portrait | |
| 10 | Firm Model II | — | | Gap | No named thinkers |
| 11 | Firm Model III | — | | Gap | No named thinkers |
| 12 | Factor Markets | — | | Gap | Smith (once) |
| 13 | Labor Markets and Discrimination | Gary Becker | Pro | Need portrait | Card, Spence |
| 14 | Free Market Prescription for Poverty | Milton Friedman and Darrick Hamilton, a pair | Pro / Critical | Friedman **Built** · Hamilton need portrait | Logan, Okun, Galbraith (aphorism), Stigler |
| 15 | Elasticity | — | | Gap | Veblen, Giffen, Sowell, Marx (once each) |
| 16 | Institutions | Daron Acemoglu | Center | Have portrait | Romer, de Soto, Coase |
| 17 | Externalities | — | | Gap | No named thinkers |
| 18 | Tragedy of the Commons | Elinor Ostrom | Center | Need portrait | Hardin |
| 19 | The Case for (Pigouvian) Taxes | A. C. Pigou and Ronald Coase, a pair | Critical / Pro | **Built** · Need portraits | Buchanan, Tullock, Hayek. The prose never names Pigou himself, only "Pigouvian," so his card does that work. |
| 20 | Economics of Healthcare | Kenneth Arrow and George Akerlof | Critical / Critical | Akerlof **Built** · Arrow need portrait | Stiglitz, Spence, Friedman, Sowell |
| 21 | Monopoly | — | | Gap | No named thinkers |
| 22 | Addressing Market Power | George Stigler | Pro | Need portrait | Schumpeter, Friedman, Tullock |
| 23 | Monopolistic Competition | John Kenneth Galbraith | Critical | Need portrait · needs a short passage | Chamberlin (alternate) |
| 24 | Oligopoly, Cartels, and Games | John Nash | No side | Need portrait | Cournot, Bertrand |
| 25 | Behavioral Economics | Richard Thaler | Critical | Need portrait | |
| 26 | The Case for (and Limits of) Markets | Adam Smith and Michael Sandel, a pair | Pro / Critical | Need portraits | Simon |

Notes on the Econ picks:
- **Friedman moved from Ch 6 to Ch 14**, where the negative income tax gets its full treatment, and pairs with Hamilton. Stiglitz takes Ch 6, where the book already names him as the leading critic of the welfare theorem's fine print.
- **Ch 20 has two market-critical cards.** Arrow's 1963 paper is the chapter's "special home," and Akerlof's lemons model is its core idea. Friedman's "someone else's money" line in the same chapter links back to his Ch 14 card for the other side.
- **Galbraith in Ch 23** would need a short new passage on his "dependence effect" (advertising creates the wants it then satisfies). Today he's only in Ch 14, as an aphorism.
- **Ideas for the gaps** (each would need new text): Jevons for Ch 2 (marginal utility), Alfred Marshall for Ch 15 (he introduced elasticity), Joan Robinson for Ch 21 (price discrimination; a market-critical voice), John Bates Clark for Ch 12 (marginal productivity).

## Portraits to request (next batch)

**Learning (23):** bloom, kahneman, milgram, hattie, cohen, seligman, baumrind, piaget, bruner, bandura, haidt, erikson, dweck, asch, sherif, skinner, maslow, sweller, bjork, flynn, gardner, semmelweis, chetty

**Econ (17):** hayek, veblen, ricardo, laffer, baumol, becker, hamilton, ostrom, pigou, coase, arrow, stigler, galbraith, nash, thaler, smith, sandel

**Already have (6):** friedman, sowell, bastiat, akerlof, stiglitz, acemoglu

Drop anyone Benjamin swaps out in the tables above.
