# Bank on Viju favicon assets

The SVG, PNG, and ICO icons in this folder are generated from the current Bank on Viju logo mark. They are served from `/static/favicons/`.

The document head links these files in `pages/_document.tsx`. Keep the app name and colors consistent with the brand when updating the manifest or browser tile metadata.

```html
<link rel="icon" type="image/svg+xml" href="/static/favicons/favicon.svg" />
<link rel="icon" type="image/png" sizes="32x32" href="/static/favicons/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/static/favicons/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/static/favicons/apple-touch-icon.png" />
<link rel="manifest" href="/static/favicons/site.webmanifest" />
<link rel="mask-icon" href="/static/favicons/safari-pinned-tab.svg" color="#286B52" />
<link rel="shortcut icon" href="/static/favicons/favicon.ico" />
<meta name="application-name" content="Bank on Viju" />
<meta name="apple-mobile-web-app-title" content="Bank on Viju" />
<meta name="msapplication-TileColor" content="#286B52" />
<meta name="msapplication-TileImage" content="/static/favicons/mstile-144x144.png" />
<meta name="theme-color" content="#286B52" />
```
