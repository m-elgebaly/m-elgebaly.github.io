# m-elgebaly.github.io

Source of my portfolio: **https://m-elgebaly.github.io**

Plain HTML, CSS and JavaScript. No build step; GitHub Pages serves the files as they are.

## Update the content

Everything on the page (case studies, projects, experience, skills, social links) lives in **`data.js`**.

- **Add a GitHub project:** copy one block in `projects`, change `repo`, `title`, `text`, `tags`, `group` and `level`, then commit. The site updates in about a minute.
- **Add a work case study:** copy one block in `cases`. `level` decides where it appears on the ladder (0 Business, 1 Data, 2 Automation, 3 Machine learning, 4 Generative AI).
- **Change a handle:** edit `socials`.

## Files

| File | What it does |
|---|---|
| `index.html` | Page structure |
| `styles.css` | Look: palette, pixel panels, layout, mobile |
| `main.js` | Renders `data.js`, runs the ladder and the project filters |
| `data.js` | All the content |
| `icons.js` | Social icons |
| `assets/sprites/` | Pixel character poses (from my video template) |
| `assets/fonts/` | Pixelify Sans, Press Start 2P, Atkinson Hyperlegible Next |

## Preview locally

```bash
python -m http.server 8000
# open http://localhost:8000
```
