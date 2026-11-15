# Daksh Saini – Book Portfolio

An interactive book-style portfolio with two editions: **Ink** (printed paper) and **Code** (blueprint).
Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Run it locally
1. Open this folder in VS Code.
2. Install the **Live Server** extension, right-click `index.html`, choose **Open with Live Server**.
   (Or just double-click `index.html`.)

## Push to GitHub
```bash
git init
git add .
git commit -m "Add book portfolio"
git branch -M main
git remote add origin https://github.com/DakshSaini5/portfolio.git
git push -u origin main
```
Create the empty `portfolio` repository on GitHub first.

## Deploy on Vercel
1. Go to vercel.com, choose **Add New > Project** and import the GitHub repo.
2. Framework preset: **Other**. Leave build command and output directory empty.
3. Click **Deploy**. Every `git push` to `main` redeploys automatically.

## Edit your content
- Text and links: `index.html` (each page is a `.face` block).
- Colours: the variables at the top of `css/style.css`.
- Behaviour: `js/main.js`.
