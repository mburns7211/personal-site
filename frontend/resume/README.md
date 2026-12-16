# Resume PDF

`resume.html` is the source for `../src/resources/Matthew_Burns_Resume.pdf`
(the file behind the site's "Download PDF" button).

## Edit

Edit `resume.html` directly (content and inline CSS). It is print-optimized for
US Letter with 0.5in margins and should stay on one page. Keep it in sync with
`src/pages/Resume.js` and `src/pages/Skills.js` where the content overlaps.

## Rebuild

```sh
./build-pdf.sh
```

This prints `resume.html` with headless Google Chrome
(`/Applications/Google Chrome.app`; override with `CHROME=/path/to/chrome`) and
overwrites `src/resources/Matthew_Burns_Resume.pdf`. Open the PDF afterwards to
check it still fits on one page.
