# Key Thinker portrait queue

This is the working list for making the Key Thinker portraits. Benjamin asks ChatGPT to make them one at a time and put each one in this repository. Claude then checks them, converts them, and builds the cards. Which thinkers get a card, and why, is decided in `docs/KEY-THINKER-PROGRAM.md`; this file only tracks the portraits.

## For ChatGPT: how to make and submit a portrait

1. Take the next unchecked name from the list below.
2. Make the portrait with the prompt in the next section. Fill in the name and dates exactly as listed.
3. Check the likeness against real photographs of the person. If the face is invented or doesn't match, make it again or skip that person and say so in the pull request. A card can run without a portrait; a wrong face can't run at all.
4. Put it in GitHub:
   - Repository: `bpacini-alt/Econ-150-textbook`.
   - Use one branch per working day, named `portraits/<date>` (for example `portraits/2026-12-16`), and one pull request for that branch, titled `Key Thinker portraits: <names>`. Add each new portrait to the same branch and pull request as you go, and update the title's list of names.
   - Save the image in `thinker/photos/` as `<slug>.png` or `<slug>.webp`, using the slug in the list (lowercase last name).
   - Add an entry for it to `thinker/photo-credits.json` with `source` (the photographs you checked the likeness against), `license` ("AI-generated artwork"), and `credit` ("Portrait: AI-generated sketch").
   - In this file, check the person's box in the same pull request.
   - Change nothing else: no chapter pages, no `thinker/portraits/`, no other folders.
   - Leave the pull request open. Don't merge it.

## Reference Rights

Prefer a source whose file or archive record identifies a license that permits adaptations, such as CC BY or CC BY-SA, or states a documented public-domain basis. For commissioned or permission-based sources, record the permission and its scope. Check the actual image record and who is credited with licensing it. An image credit or a link alone supplies provenance.

For each new or revised portrait, log the source title, credited creator, source link, license and license link (or public-domain basis), and how the image was adapted in `photo-credits.json`. Carry the attribution, source and license links, modification disclosure, and any applicable ShareAlike terms through to the published portrait credit. Treat AI disclosure as a separate part of the credit. If rights remain uncertain, mark the candidate as held and keep it off the live book pending permission or a replacement.

### Existing Portraits

The December 16 audit covers all 24 portrait subjects already in the repository or staged in its portrait pull requests. See [the rights records](photo-credits.json) for each subject, including the different Kohlberg and Erikson sketches in PR #328. A checked box records that artwork exists. Publication status is recorded separately.

- **Documented reference rights (11).** Skinner (CC BY 3.0), Haidt (CC BY 2.0), Dweck and Hattie (CC BY-SA 3.0), Bandura (CC BY-SA 4.0), and Maslow, Baumrind, Bruner, Piaget, Smith, and Bentham (U.S. public domain).
- **Publication hold (1).** Sweller. Resolve before publishing or reusing these images. For a card already using one, retain the card text and prioritize replacing or removing the portrait in a card PR.
- **No specific third-party reference recorded (12).** Friedman, Sowell, Bastiat, Akerlof, Stiglitz, Acemoglu, Bloom, Kahneman, Seligman, Kohlberg, Erikson, and Vygotsky. Kohlberg was redrawn from an AI-generated likeness supplied by Benjamin, who reports that it was based on a variety of references without using a particular photograph as the source. Erikson and Vygotsky were redrawn from likenesses supplied by Benjamin whose exact provenance was not stated. No external photo license is claimed for these portraits.

The revised Haidt, Dweck, Hattie, and Bruner source sketches use different, documented references. Rebuild their EDCOR card images from these sketches before applying the new credit lines. Link the original source and license on the card. Distribute the Dweck and Hattie adaptations under CC BY-SA 3.0 to the extent applicable. The canonical Bruner sketch now depicts him in 1961.

### Additional Reference Leads

The 1968 *Michiganensian* yearbook identifies the same photograph used for the Piaget sketch. Add its source credit to the card. The [1961 Bruner portrait](https://commons.wikimedia.org/wiki/File:Photo_of_Jerome_S._Bruner_published_in_Technology_Review_(1961).jpg) is the source for the mid-career redraw. Commons lists it as U.S. public domain for nonrenewal. [Bandura’s 2005 photograph](https://commons.wikimedia.org/wiki/File:Albert_Bandura_Psychologist_(headshot).jpg) is the source for the new Bandura redraw and is listed as CC BY-SA 4.0. Carry the source and license links and ShareAlike terms into the card. The [rights records](photo-credits.json) record leads for Kohlberg, Erikson, and Sweller and the evidence still needed.

## The Prompt

```
Draw a portrait of [NAME] ([DATES]), as he/she looked in his/her best-known photographs.

Style (keep exactly the same for every portrait in this set):
- Graphite pencil drawing on warm off-white paper, like a fine-art book illustration
- Head and shoulders, face centered, looking toward the viewer, a slight natural expression
- Use visible, tapered graphite strokes and open directional cross-hatching. Leave some paper showing through the highlights, simplify clothing textures, and keep facial proportions and expression faithful to the reference.
- Black and gray pencil only: no color
- The drawing fades softly into the paper at the shoulders: no frame, no border, no background scene
- Square image, at least 1024 × 1024 px
- Below the portrait, with clear space between, the person's name in a plain serif font
```

The name under the portrait is fine; Claude crops it off. Skinner and Maslow are the first examples of the slightly looser graphite style.

## The list

### The Science of Learning (EDCOR 310)

- [x] `bloom` Benjamin Bloom (1913–1999): card live
- [x] `kahneman` Daniel Kahneman (1934–2024): card live
- [x] `hattie` John Hattie (born 1950): card live
- [x] `seligman` Martin Seligman (born 1942): card live
- [x] `piaget` Jean Piaget (1896–1980)
- [x] `bruner` Jerome Bruner (1915–2016)
- [x] `bandura` Albert Bandura (1925–2021)
- [x] `vygotsky` Lev Vygotsky (1896–1934). He died at 37: draw him as a young man.
- [x] `haidt` Jonathan Haidt (born 1963)
- [x] `kohlberg` Lawrence Kohlberg (1927–1987)
- [x] `erikson` Erik Erikson (1902–1994)
- [x] `dweck` Carol Dweck (born 1946)
- [x] `skinner` B. F. Skinner (1904–1990)
- [x] `maslow` Abraham Maslow (1908–1970)
- [x] `sweller` John Sweller (born 1946). Source sketch exists. Publication on hold until reference rights are confirmed or a replacement is available.
- [x] `baumrind` Diana Baumrind (1927–2018)

### Principles of Microeconomics (Econ 150)

Friedman, Sowell, Bastiat, Akerlof, Stiglitz, and Acemoglu are already done.

- [x] `smith` Adam Smith (1723–1790)
- [x] `bentham` Jeremy Bentham (1748–1832). Few likenesses exist: check carefully.
- [ ] `hayek` Friedrich Hayek (1899–1992)
- [ ] `mises` Ludwig von Mises (1881–1973)
- [ ] `ricardo` David Ricardo (1772–1823). Few likenesses exist: check carefully.
- [ ] `pareto` Vilfredo Pareto (1848–1923)
- [ ] `marshall` Alfred Marshall (1842–1924)
- [ ] `becker` Gary Becker (1930–2014)
- [ ] `veblen` Thorstein Veblen (1857–1929)
- [ ] `mill` John Stuart Mill (1806–1873)
- [ ] `ostrom` Elinor Ostrom (1933–2012)
- [ ] `pigou` Arthur Cecil Pigou (1877–1959). Few photographs exist: check carefully.
- [ ] `coase` Ronald Coase (1910–2013)
- [ ] `arrow` Kenneth Arrow (1921–2017)
- [ ] `stigler` George Stigler (1911–1991)
- [ ] `galbraith` John Kenneth Galbraith (1908–2006)
- [ ] `nash` John Nash (1928–2015)
- [ ] `thaler` Richard Thaler (born 1945)
- [ ] `marx` Karl Marx (1818–1883)

Joan Robinson (Econ Chapter 21) is still undecided; don't make her portrait yet.

## For Claude: when a portrait pull request arrives

Check each face against the person. Then crop above the name, convert it with `thinker/sketch_portrait.py <slug> --sketched` (adding `--crop` if a hat or hair is clipped), compare it with the existing set, and build the card in the next card batch. Close the loop by noting in `docs/KEY-THINKER-PROGRAM.md` which cards are built.
