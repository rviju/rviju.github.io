const fs = require('fs');
const globby = require('globby');
const prettier = require('prettier');
const siteMetadata = require('../data/siteMetadata');

(async () => {
  const prettierConfig = (await prettier.resolveConfig('./prettier.config.js')) || {};
  const files = await globby([
    'pages/**/*.js',
    'pages/**/*.tsx',
    'data/blog/**/*.mdx',
    'data/blog/**/*.md',
    'public/tags/**/*.xml',
    '!pages/_*.js',
    '!pages/_*.tsx',
    '!pages/api/**',
    '!pages/404.*',
    '!pages/blog/[...slug].*',
    '!pages/blog/page/[page].*',
    '!pages/apps/dr-calculator-preview.*',
  ]);

  const articleSource = fs.readFileSync('data/pensionArticles.ts', 'utf8');
  const pensionSlugs = Array.from(
    articleSource.matchAll(/slug:\s*'([^']+)'/g),
    (match) => match[1]
  );
  const financeSource = fs.readFileSync('data/personalFinanceArticles.ts', 'utf8');
  const financeSlugs = Array.from(
    financeSource.matchAll(/slug:\s*'([^']+)'/g),
    (match) => match[1]
  );
  const routes = files.flatMap((file) => {
    if (file === 'pages/knowledge-centre/pension/[slug].tsx') {
      return pensionSlugs.map((slug) => `/knowledge-centre/pension/${slug}`);
    }
    if (file === 'pages/knowledge-centre/personal-finance/[slug].tsx') {
      return financeSlugs.map((slug) => `/knowledge-centre/personal-finance/${slug}`);
    }
    const route = file
      .replace(/^pages\//, '/')
      .replace(/^data\/blog\//, '/blog/')
      .replace(/^public\//, '/')
      .replace(/\.(tsx|js|mdx|md|xml)$/, '')
      .replace(/\/index$/, '')
      .replace(/^\/index$/, '/');
    return [route];
  });

  const uniqueRoutes = Array.from(new Set(routes)).filter((route) => !route.includes('['));
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${uniqueRoutes
    .map((route) => `  <url><loc>${siteMetadata.siteUrl}${route === '/' ? '' : route}</loc></url>`)
    .join('\n')}\n</urlset>`;

  const formatted = prettier.format(sitemap, { ...prettierConfig, parser: 'html' });
  fs.writeFileSync('public/sitemap.xml', formatted);
})();
