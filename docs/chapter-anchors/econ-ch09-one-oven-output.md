# Econ Chapter 9 · One Oven, More Cooks

- **Chapter source:** [Chapter 9](../../etb-live/Chapter9.html), opening and “Cost Curves and Diminishing Returns,” reviewed on Econ main commit `03a232644bece01191ee0ffc94ff2da7fe4defba` (December 21, 2026).
- **Core idea:** With one oven fixed, additional cooks initially raise total meals quickly, then add fewer and fewer meals. The upper production function and lower marginal-output graph share each cook's x-position; the lower value is the rise or fall between two adjacent points above. The manager changes from neutral to excited, concerned, and sweating as the kitchen crowds.
- **Misconception to avoid:** Diminishing marginal output does not mean total output must already be falling. The chapter table stops at six cooks and stays positive. The seventh cook's drop is an explicitly labeled hypothetical extension, not an observed outcome or a row in that table.
- **Exact approved original:** `etb-live/images/chapter-anchors/ch09-one-oven-total-and-marginal-output.gif`, identical bytes to Library “econ-09-total-and-marginal-output-v3.gif” (`libfile_4cbd0acef5e88191a2b003a54537c993`, version 0; SHA-256 `1dfe726b517156718e00b3f55bb31decf2b9f51c3a48c91abe6b4d155461ccf1`). 1200 × 675, seven frames, six at 1.2 seconds and a 2.3-second final hold.
- **Display copy:** `ch09-one-oven-total-and-marginal-output.webp`, quality 85 animated WebP, 1200 × 675, same seven frames and durations; the chapter uses this lighter copy while the approved GIF remains in the repository.
- **Approval:** Benjamin chose the kitchen production function, asked for earlier diminishing returns, a manager whose expression tracks production, then aligned total-output and marginal-output graphs. He saw the resulting v3 GIF and said, “Approved. Let's get it into the chapter.” The separate concept and exact-image approvals are complete; publication awaits the placement PR's merge and live check.
- **Placement:** Opening figure after the title card. Caption names the kitchen and asks when the next cook helps less. The hook introduces the two curves and the fixed oven; the later cost-curves passage develops the mechanism and distinguishes the six tabulated cooks from the illustrative seventh.

## Production record

The composite was made from an original AI-generated open-floor kitchen, cook character sheets, and a manager-expression sheet, then animated with a local Pillow script. The final script is archived in Library as “econ09_gif_v3.py” (`libfile_28a4f31e10348191a8847f61979e2409`); the final manager sheet is “econ-09-manager-expressions.png” (`libfile_f53055249f0c8191b2525c65c758109b`). The original generator prompts are unavailable in this handoff, so this note records the actual edits rather than inventing them:

1. The first kitchen draft placed added cooks around the one oven and drew a single production function.
2. The v2 revision moved the downturn earlier and added the manager's changing expression.
3. The approved v3 revision added aligned total-output and marginal-output graphs. Its `q` series is `[0, 10, 24, 36, 44, 48, 50, 44]`; the first seven entries reproduce the chapter's 0–6 cook table, and the final 44 is the illustrative seventh-cook extension. The corresponding marginal increments are `+10, +14, +12, +8, +4, +2, −6`.

[Cross-book ledger](../CHAPTER-MENTAL-ANCHOR-TRACKER.md).
