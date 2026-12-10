# CyberAware (4-page fun edition)

Pages: `index.html` (Home), `learn.html` (articles), `play.html` (Phish or Legit game + quizzes), `scores.html` (level, badges, progress, leaderboard).
Built with HTML, CSS and vanilla JavaScript. No build step.

## Edit content
All articles, quizzes, jokes and Phish or Legit messages are in `js/data.js`. Colors are at the top of `css/style.css`.

## Limitation
XP, progress and the leaderboard are saved with `localStorage`, so they exist only in each visitor's browser. A shared leaderboard needs a back end.

## Deploy to GitHub Pages
1. Push this folder to a GitHub repository (`index.html` in the root).
2. Settings > Pages > Deploy from a branch > `main` and `/ (root)` > Save.
3. Open `https://<username>.github.io/<repo>/` after a minute.
