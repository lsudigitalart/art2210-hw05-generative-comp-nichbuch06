Sol LeWitt — inspired generative composition

What this is

A small p5.js sketch that generates a modular grid inspired by Sol LeWitt's wall drawings. Each cell follows a simple instruction (parallel lines, diagonal lines, concentric circles, or cross-hatch) with a small amount of controlled randomness. The result echoes LeWitt's rule-based systems while allowing emergent variation.

How to run

1. Open `index.html` in a browser (double-click or serve the folder with a static server).
2. Press SPACE to generate a new composition (changes the seed).
3. Press S to save the canvas as a PNG. The seed is included in the filename and visible in the lower-right caption.

Notes

- The sketch uses `p5.js`. The `libraries/` folder already contains `p5.min.js` and `p5.sound.min.js`.
- The canvas will try to resize to the window; for best results open in a square view or resize your browser window.

Artistic intent

Sol LeWitt's work often used simple sets of rules to create complex, large-scale wall drawings. This program adopts that spirit: each cell receives a simple instruction and the composition emerges from repeating those instructions across a grid. The result is meant to suggest modular systems, repetition, and subtle variation.