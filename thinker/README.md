# Key Thinker portraits

Pencil-sketch portraits for the Key Thinker cards (see `docs/textbook-box-previews/key-thinker-box.html` and the box master tracker).

1. Put the original photo in `photos/`, named for the thinker (`pigou.jpg`).
2. Add its source, license, and credit line to `photo-credits.json`. Use only photos whose license allows changes: public domain, CC0, CC BY, or CC BY-SA.
3. Run `python3 thinker/sketch_portrait.py pigou` from the repository root. The sketch lands in `portraits/pigou.webp`.
4. If the crop misses the face, rerun with `--crop x,y,size` (fractions of the photo).

Every portrait goes through the same steps, so the set matches. A thinker without a usable photo keeps the large idea sketch.

`etb-thinker.css` and `etb-thinker.js` are the card's shared stylesheet and animation, identical in both textbook repositories (change them in matching pull requests). EDCOR 310 places cards from Unit 1 on; copy a finished portrait into that repository's `thinker/portraits/`.
