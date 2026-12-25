# Key Thinker portrait queue

This is the working list for making the Key Thinker portraits. Benjamin asks ChatGPT to make them one at a time and put each one in this repository. Claude then checks them, converts them, and builds the cards. Which thinkers get a card, and why, is decided in `docs/KEY-THINKER-PROGRAM.md`; this file only tracks the portraits.

**Where the portraits get made:** Benjamin's ChatGPT conversation for this set is https://chatgpt.com/c/6b1d9e10-5078-83e8-9b04-31fab6916ca8 (December 20, 2026). It only opens in Benjamin's ChatGPT account, so Claude can't read it; continue new batches there so the style stays the same.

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

## The prompt

```
Draw a portrait of [NAME] ([DATES]), as he/she looked in his/her best-known photographs.

Style (keep exactly the same for every portrait in this set):
- Graphite pencil drawing on warm off-white paper, like a fine-art book illustration
- Head and shoulders, face centered, looking toward the viewer, a slight natural expression
- Fine cross-hatching for shading; soft, realistic likeness; no caricature
- Black and gray pencil only: no color
- The drawing fades softly into the paper at the shoulders: no frame, no border, no background scene
- Square image, at least 1024 × 1024 px
- Below the portrait, with clear space between, the person's name in a plain serif font
```

The name under the portrait is fine; Claude crops it off.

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
- **Note (December 17, 2026):** sources for Skinner, Maslow, and Sweller (plus Baumrind, Bentham, and Smith) were made on the closed PR #330, branch `portraits/2026-12-16`. That PR also replaced eight existing sources, so it was closed. Redo as a fresh PR from main that adds only the new files and their credits.
- [ ] `skinner` B. F. Skinner (1904–1990)
- [ ] `maslow` Abraham Maslow (1908–1970)
- [ ] `sweller` John Sweller (born 1946). Few photographs exist: check the likeness carefully.
- [ ] `baumrind` Diana Baumrind (1927–2018)

### Principles of Microeconomics (Econ 150)

Friedman, Sowell, Bastiat, Akerlof, Stiglitz, and Acemoglu are already done.

- [ ] `smith` Adam Smith (1723–1790)
- [ ] `bentham` Jeremy Bentham (1748–1832). Few likenesses exist: check carefully.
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

## Claude handoff: recovered December 16 portrait batch

The assets in this batch are ready for card preparation. The revised source sketches are Bandura, Bruner, Dweck, Haidt, Hattie, Kohlberg, Erikson, and Vygotsky; new source sketches are Baumrind, Bentham, Maslow, Skinner, Smith, and Sweller. The detailed source, rights status, and proposed credit for each are in `photo-credits.json`. The image has a printed name below it; crop that off before making the card art.

1. Convert the new and revised source images with `thinker/sketch_portrait.py <slugs> --sketched`, compare them with the existing card set, and update the matching card assets.
2. Update portrait credit lines from `photo-credits.json`. Carry through source links, creator attribution, license links, adaptation disclosure, and ShareAlike terms where applicable. Piaget's existing sketch also needs its newly documented source credit.
3. Keep the portraits marked `no_source_recorded` accurately described; do not present these entries as third-party-photo rights clearance. The Kohlberg, Erikson, Vygotsky, and Sweller entries rely on likenesses Benjamin supplied, and the exact creation/source provenance is not recorded for all of them.
4. In `docs/KEY-THINKER-PROGRAM.md`, update the card build status after the assets and credits are in place. The book's existing live cards are documented there; the portrait source updates still need to flow into those cards.
5. Review the remaining Econ portrait queue and build the next batch only after the source images arrive. Joan Robinson remains undecided.


