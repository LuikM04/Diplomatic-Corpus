# Diplomatic Corpus

A Vercel-ready static website for browsing a multilingual diplomatic discourse corpus.

## Main Files

- `index.html` - website entrypoint for Vercel
- `styles.css` - visual design
- `script.js` - search, filters, language UI, and CSV loading
- `corpus.csv` - corpus data used by the website
- `vercel.json` - Vercel configuration
- `package.json` - project metadata for Vercel

## Deploy On Vercel

1. Upload this folder to a GitHub repository.
2. Go to `https://vercel.com/new`.
3. Import the GitHub repository.
4. Keep the framework preset as `Other` if Vercel asks.
5. Leave the build command empty.
6. Use `.` as the output directory, or leave it empty if Vercel reads `vercel.json`.
7. Deploy.

Vercel will serve `index.html` as the website and load `corpus.csv` in the browser.
