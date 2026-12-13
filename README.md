# GEC-104-Reviewer-Descrete
Interactive reviewer for GEC 104 (Mathematics in the Modern World) with summaries, formulas, proofs, and practice quizzes.

# GEC 104 Reviewer

An interactive study page for **GEC 104: Mathematics in the Modern World**. Pick a topic and get a short summary, key formulas with solved examples, step-by-step proofs, a guide to the question types you will see, and multiple-choice practice with explanations.

Built with plain HTML, CSS, and JavaScript. There is no build step and there are no dependencies.

## Topics covered

| Topic | Section |
| --- | --- |
| Divisibility | 4.4 |
| Floor & Ceiling | 4.6 |
| Contradiction & Contraposition | 4.7 |
| √2 & Primes | 4.8 |
| Graphs & Euler circuits and paths | Ch. 6 |

## Features

- **Summary** of each topic in a few short points.
- **Formulas with solved examples**, collapsible so you can try first and check after.
- **Proofs** written out step by step (for example, transitivity of divisibility, irrationality of √2, infinitely many primes, and why Euler circuits need every degree to be even).
- **Question types**: every practice question is tagged as *Compute*, *Identify*, *Counterexample*, *Proof*, *Application*, or *Concept*, with a note on how to approach each.
- **Practice quiz** with instant feedback and a short explanation for every answer. Answer order is shuffled, you can filter by question type, and you can reshuffle at any time. A running score is shown.
- **Euler's Law checker** (Graphs & Euler topic): enter a list of vertex degrees such as `5,3,3,3` and see whether an Euler circuit, an Euler path, or neither is possible.
- **Light and dark mode** that follows your device setting, plus a layout that works on phones.

## Getting started

No installation is needed.

1. Clone or download this repository.
2. Open `index.html` in any modern browser.

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
# then open index.html in your browser
```

If you prefer a local server:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

### Deploy with GitHub Pages

1. Push the files to the root of your repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your main branch and the `/ (root)` folder, then save.
4. Your reviewer will be live at `https://<your-username>.github.io/<your-repo>/` after a minute or two.

## Project structure

```
.
├── index.html   # Page shell: header, topic tabs, main content area
├── styles.css   # Layout, colors, light/dark themes, quiz styling
└── script.js    # All content (topics, formulas, proofs, questions) and the rendering logic
```

## Adding or editing content

All study content lives in `script.js`. Each topic is an object in the `D` array:

```js
{
  n: "Topic name (section)",
  sum: ["Summary point 1", "Summary point 2"],
  fm:  [["Formula name", "formula text"]],
  tips: [["Compute", "how to approach this type of question"]],
  qs: [
    {
      t: "Compute",                 // question type
      q: "Question text",
      o: ["Right answer", "Wrong 1", "Wrong 2", "Wrong 3"],
      a: 0,                         // index of the correct option in `o`
      w: "Why this answer is correct."
    }
  ]
}
```

- Options are shuffled when displayed, so the correct answer can always be listed first in `o` with `a: 0`.
- Solved examples for the formulas and the step-by-step proofs are stored in separate arrays (`EX` and `PF`) that line up with the topic order in `D`.
- Question types and their descriptions are defined in the `TYPES` object at the top of the file.

## Accessibility

- Topic tabs use `role="tablist"` and `aria-selected`.
- Score and result messages use `aria-live` so screen readers announce updates.
- Buttons have visible keyboard focus outlines.

## Disclaimer

This is a student-made review aid, not an official course resource. Always check against your lecture notes, textbook, and instructor's materials.

## License

This project is licensed under the [MIT License](LICENSE).
