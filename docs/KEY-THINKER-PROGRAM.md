# Key Thinker program (both books)

Started December 12, 2026. This is the cross-book plan for the **Key Thinker** cards: the potential thinkers for every chapter, which picks are decided, which portraits exist, and how new portraits come in. The card design is the prototype in [`textbook-box-previews/key-thinker-box.html`](textbook-box-previews/key-thinker-box.html), logged in the [box master tracker](TEXTBOOK-BOX-TYPES-TRACKER.md).

## Rules

- **Goal: one thinker per chapter**, wherever a name earns it. A chapter gets a card only when a person's name is part of the idea it teaches (Erikson's stages, the Coase theorem). If none earns it, the chapter gets none. Don't force one.
- **A deliberate pair is allowed** when a chapter sets two voices against each other (Econ 19: Pigou and Coase). Pairs are the exception.
- **One card per person per book**, in the chapter that leans on them most. Later chapters link back.
- **One exception, the bookend:** Adam Smith gets two Econ cards. The first opens Part I ("Before We Begin," beside Read's pencil) with *The Wealth of Nations*: the division of labor and the invisible hand. The second closes the book in Chapter 26 with *The Theory of Moral Sentiments*: the same face, showing that his case for markets rested on sympathy and conscience. No one else gets a bookend.
- The card counts as one of the chapter's three to five callouts and follows the box master's spacing rules.
- **Econ placement:** pro-market voices go in the first half (Units I–II, Chapters 1–14). Market-critical voices go in the second half (Units III–IV, Chapters 15–26). A pro-market voice appears in the second half only as half of a pair, where the chapter itself stages the debate. Across the book, keep the two sides roughly even.
- **Who counts:** the goal is a who's who of the greats, not a tour of today's names. A contemporary thinker earns a card only when the chapter is built on their work.
- Every portrait carries a small credit line. AI-generated portraits say "Portrait: AI-generated sketch."

## How picks get decided

The tables below are **potentials**, on purpose comprehensive. Benjamin and Claude go through them a few chapters at a time, with pros and cons for each candidate, and record the pick in the **Decided** column. Suggested batches:

- Learning: Chapters 1–6, 7–12, 13–18, 19–26
- Econ: Unit I (Part I opener and Chapters 0–8), Unit II (9–14), Unit III (15–20), Unit IV (21–26)

**Lead** is the current front-runner, not a decision. An asterisk (\*) means the person isn't named in the chapter yet, so picking them means adding a short passage.

## How portraits come in

ChatGPT (or anyone helping) makes the images. Claude turns them into the cards.

1. **Make one portrait per person**, one image per file. Separate files are easier than sheets, which have to be cut apart.
2. **Keep the style the same for everyone.** Use the same prompt for every image. Benjamin's first six (Friedman, Sowell, Bastiat, Akerlof, Stiglitz, Acemoglu) set the look: a graphite pencil portrait, head and shoulders, fine cross-hatching, warm off-white paper, no color, no text, no border, face centered. *Benjamin: paste the exact prompt you used here, so every batch matches.*
3. **Name each file by its slug** (last name, lowercase: `skinner.png`; `deci-ryan` style for a joint card) and save it as PNG, at least 1024 px on the short side.
4. **Put the files in `thinker/photos/`** in the Econ 150 repository, for both books for now, on a branch with a pull request titled `Key Thinker portraits: <names>`. Don't push to `main`.
5. **Add one entry per image to `thinker/photo-credits.json`**, following the existing entries. For AI images, the credit is "Portrait: AI-generated sketch."
6. **Benjamin checks each face** against a real photo before it goes in. AI likenesses drift.
7. **Claude runs** `python3 thinker/sketch_portrait.py <slugs> --sketched`, which crops, tints, and circles each image so the set matches. Then Claude builds the cards.

Only ask for portraits of **decided** picks (see the list at the end), so no one draws people who don't make the cut.

When the cards move into the books, the converter becomes a shared tool with identical copies in both repositories, like `aphorism/`. Then Learning portraits move to the EDCOR 310 repository.

## Learning (EDCOR 310) — potentials

| Ch | Chapter | Lead | Other potentials | Decided |
|---|---|---|---|---|
| **Batch 1** | | | | |
| 1 | The Purpose of Education | Benjamin Bloom | John Dewey\*, William James\* (*Talks to Teachers*), Daniel Willingham, Nassim Taleb, Robert Rosenthal, Aristotle, Joseph Campbell, E. D. Hirsch\* | |
| 2 | Cognitive Biases | Daniel Kahneman | Amos Tversky\* (as a joint card), Leon Festinger\*, Paul Meehl\*, Herbert Simon\*, David Hume | **Kahneman** (Dec 12) |
| 3 | An Introduction to Empiricism | Stanley Milgram | Karl Popper, Solomon Asch, Philip Zimbardo (as a caution), Sigmund Freud (as the unfalsifiable foil), B. F. Skinner, Carl Rogers, Wilhelm Wundt\*, Francis Bacon\* | |
| 4 | Evidence-Based Practice | John Hattie | Edward Thorndike\* (first to measure teaching), Michael Posner, Albert Bandura, Siegfried Engelmann\*, Barak Rosenshine | |
| 5 | Statistical Significance | Ronald Fisher\* | Jerzy Neyman\*, John Ioannidis\*, Karl Popper | |
| 6 | Practical Significance | Jacob Cohen | John Hattie, Gene Glass\* (coined "meta-analysis"), David Hume | |
| **Batch 2** | | | | |
| 7 | Mental Health | Aaron Beck\* | Jonathan Haidt (card in 13), Elizabeth Loftus, Jean Twenge\*, Albert Ellis\* | |
| 8 | Positive Psychology | Martin Seligman | Mihaly Csikszentmihalyi, Aristotle, Christopher Peterson, Ed Diener\* | |
| 9 | Parenting | Diana Baumrind | John Bowlby, Mary Ainsworth, Harry Harlow\*, Thomas Bouchard, Judith Rich Harris | |
| 10 | Child Development | Jean Piaget | Peter Gray, Maria Montessori, Lev Vygotsky | |
| 11 | Constructivism | Jerome Bruner | Lev Vygotsky, Jean Piaget, John Dewey\*, David Ausubel (cited, not discussed), Michael Posner, Siegfried Engelmann (as the counterpoint) | |
| 12 | Social Learning Theory | Albert Bandura | Lev Vygotsky (13 mentions), Urie Bronfenbrenner (12 mentions), Robert Rosenthal | |
| **Batch 3** | | | | |
| 13 | Adolescent Development and Moral Foundations | Jonathan Haidt | Lawrence Kohlberg (20 mentions; a natural pair: reason vs. intuition), Carol Gilligan, David Elkind, Sigmund Freud | **Haidt** (Dec 12) |
| 14 | Identity and Identity Formation | Erik Erikson (card built) | James Marcia, Claude Steele, Charles Cooley, Dan McAdams, William James\* (the self) | |
| 15 | Personality Theory | Gordon Allport\* | Hans Eysenck\*, Raymond Cattell\*, Paul Costa and Robert McCrae\* (Big Five), Michael Ashton and Kibeom Lee\* (HEXACO), Walter Mischel, Nathan Hudson | |
| 16 | Agency and Self-Belief | Carol Dweck | Martin Seligman, Roy Baumeister, Steven Maier, Benjamin Libet, Albert Bandura, Walter Mischel, Stanley Milgram | |
| 17 | Anthropology & Culture | Solomon Asch | Horace Miner, Robert Bellah, Margaret Mead\*, Ruth Benedict\*, Clifford Geertz\* | |
| 18 | Belonging, Social Structure & Tribalism | Muzafer Sherif | Émile Durkheim, Henri Tajfel, Gordon Allport (contact hypothesis), Kurt Lewin\*, Roy Baumeister, Robert Putnam\* | |
| **Batch 4** | | | | |
| 19 | Extrinsic Motivation & Behaviorism | B. F. Skinner | Edward Thorndike\* (law of effect), Ivan Pavlov, John Watson, William James\* (habit) | |
| 20 | Intrinsic Motivation | Abraham Maslow | Edward Deci and Richard Ryan, Daniel Pink, Mihaly Csikszentmihalyi, Carl Rogers, Ross Greene | **Maslow** (Dec 12) |
| 21 | How the Brain Learns, Part I | John Sweller | William James\* (attention), George Miller, Alan Baddeley\*, Richard Atkinson and Richard Shiffrin, David Ausubel, Adele Diamond, Daniel Willingham, Roland Fryer | |
| 22 | How the Brain Learns, Part II | Robert Bjork | Hermann Ebbinghaus, Henry Roediger, John Dunlosky, George Miller, Ross Greene, Russell Barkley\* | |
| 23 | Intelligence & IQ | James Flynn | Alfred Binet\*, Charles Spearman, Lewis Terman\*, Raymond Cattell, Francis Galton\* | |
| 24 | Learner Differences | Howard Gardner (as a foil) | Daniel Willingham, David Rose\* (UDL) | |
| 25 | The Research-to-Practice Gap | Ignaz Semmelweis | Leon Festinger\*, Richard Feynman, Dan Lortie, John Hattie, Michael Posner, Lev Vygotsky, David Boser | |
| 26 | The Grand Adventure, Reprise | Raj Chetty | Thomas Lickona, Parker Palmer, Aristotle, Hugh Hartshorne and Mark May | |

### Greats of the field: who's covered and who isn't

**In the text but without a lead spot:** Vygotsky (Ch 11, 12), Kohlberg (Ch 13), Bronfenbrenner (Ch 12), Bowlby (Ch 9), Ebbinghaus (Ch 22), Popper (Ch 3), Freud (Ch 3, 13), Willingham (Ch 1, 21, 22, 24).

**Not in the book at all:** William James, Edward Thorndike, John Dewey, Alfred Binet, Harry Harlow, Leon Festinger, Kurt Lewin, Aaron Beck, Amos Tversky, Wilhelm Wundt, Ronald Fisher, Gordon Allport as a personality theorist (he's in Ch 18 only for the contact hypothesis).

**Possible pairs, where a chapter already sets two voices side by side:** Kahneman and Tversky (Ch 2, collaborators), Kohlberg and Haidt (Ch 13, reason vs. intuition), Skinner and Thorndike (Ch 19), Bandura and Vygotsky (Ch 12), Bruner and Engelmann (Ch 11, discovery vs. direct instruction).

## Econ 150 — potentials

Lean is the lead's draft spot on the pro-market to market-critical map; Benjamin signs off on every placement.

| Ch | Chapter | Lead | Lean | Other potentials | Decided |
|---|---|---|---|---|---|
| **Unit I** | **The Case for the Market** | | | | |
| Part I opener | Before We Begin | Adam Smith (*Wealth of Nations*) | Pro | Leonard Read (author of the pencil essay) | **Smith, bookend** (Dec 12) |
| 0 | Algebra Review | — | | — | |
| 1 | Thinking Like an Economist | Thomas Sowell | Pro | Gordon Tullock, Arthur Okun, John Rawls, Robert Nozick, Bryan Caplan, Lionel Robbins\*, Thomas Malthus\* | **Sowell** (Dec 12) |
| 2 | Consumer Choice | Carl Menger | Pro | William Stanley Jevons, Léon Walras (all three named once), Alvin Roth (kidney exchange), Jeremy Bentham\* | |
| 3 | Supply and Demand I | Friedrich Hayek | Pro | Alfred Marshall, Leonard Read, Ludwig von Mises\*, Vernon Smith\* | |
| 4 | Supply and Demand II | Ludwig von Mises\* | Pro | Alfred Marshall\*, Vernon Smith\*, Robert Giffen | |
| 5 | Trade, Specialization, and Efficiency | David Ricardo | Pro | Thomas Sowell, Paul Samuelson, Paul Krugman | |
| 6 | Welfare Analysis | Vilfredo Pareto | Pro (draft) | Léon Walras\*, Jules Dupuit\*, Alfred Marshall\* (consumer surplus) | |
| 7 | Taxes, Subsidies, and Incidence | Arthur Laffer | Pro | Arnold Harberger\*, Frank Ramsey\* | |
| 8 | Gains from Trade | Frédéric Bastiat | Pro | Mancur Olson\*, David Autor | **Bastiat** (Dec 12) |
| **Unit II** | **The Logic of Competition** | | | | |
| 9 | Firm Model I: Costs | William Baumol | Center | Thomas Malthus\* (diminishing returns), Alfred Marshall\* | |
| 10 | Firm Model II | Frank Knight\* | Pro | Alfred Marshall\* | |
| 11 | Firm Model III | Alfred Marshall\* | Center | Joseph Schumpeter\* | |
| 12 | Factor Markets | John Bates Clark\* | Pro | David Ricardo (rent) | |
| 13 | Labor Markets and Discrimination | Gary Becker | Pro | David Card, Michael Spence | |
| 14 | Free Market Prescription for Poverty | Milton Friedman (card built) | Pro | Darrick Hamilton, Trevon Logan, Arthur Okun, George Stigler | |
| **Unit III** | **The Critique of the Market** | | | | |
| 15 | Elasticity | Thorstein Veblen | Critical | Alfred Marshall\* (introduced elasticity), Robert Giffen | |
| 16 | Institutions | Daron Acemoglu | Center | Douglass North\*, Hernando de Soto, Paul Romer, Paul Samuelson\* (public goods) | |
| 17 | Externalities | John Stuart Mill\* | Center | Rachel Carson\*, A. C. Pigou (if he moves here from 19) | |
| 18 | Tragedy of the Commons | Elinor Ostrom | Center | Garrett Hardin, Paul Samuelson\*, Harold Demsetz\* | |
| 19 | Taxes, Subsidies, and Incentives | A. C. Pigou and Ronald Coase, a pair (cards built) | Critical / Pro | James Buchanan, Gordon Tullock | |
| 20 | Economics of Healthcare | Kenneth Arrow and George Akerlof (Akerlof card built) | Critical | Joseph Stiglitz, Michael Spence | |
| **Unit IV** | **When Competition Breaks Down** | | | | |
| 21 | Monopoly | Joan Robinson\* | Critical | Antoine Cournot\*, Abba Lerner\*, Edward Chamberlin | |
| 22 | Addressing Market Power | Joseph Stiglitz\* and George Stigler, a pair | Critical / Pro | Joseph Schumpeter, James Buchanan, Gordon Tullock, Mancur Olson\*, Harold Demsetz | |
| 23 | Monopolistic Competition | John Kenneth Galbraith\* | Critical | Edward Chamberlin, Harold Hotelling\* | |
| 24 | Oligopoly, Cartels, and Collusion | John Nash | No side | Antoine Cournot, Joseph Bertrand, John von Neumann and Oskar Morgenstern\*, Thomas Schelling\*, Robert Axelrod\* | |
| 25 | Behavioral Economics | Richard Thaler | Critical | Herbert Simon\*, Daniel Kahneman\*, Amos Tversky\* | |
| 26 | The Case for (and Limits of) Markets | Adam Smith returns (*Moral Sentiments*) and a partner | Pro / Critical | Partner: Amartya Sen\*, Karl Marx\*, Michael Sandel, Karl Polanyi\*, Henry George\* | **Smith, bookend** (Dec 12); partner open |

Portraits already made: Friedman, Sowell, Bastiat, Akerlof, Stiglitz, Acemoglu. Douglass North's 1993 Nobel was for institutions; for a "greats" list he may be the stronger Ch 16 pick.

## Portraits

**Have (6):** friedman, sowell, bastiat, akerlof, stiglitz, acemoglu

**Ready to request (decided picks and built cards still without a face):** kahneman, haidt, maslow, smith, erikson, pigou, coase

Everyone else waits until their chapter is decided.
