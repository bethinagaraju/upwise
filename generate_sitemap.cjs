const fs = require('fs');
const path = require('path');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const routes = new Set(pkg.reactSnap.include || []);
routes.add('/'); // ensure homepage is included

// Remove any unwanted routes like 404
routes.delete('/404.html');

const sitemapHeader = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;
const sitemapFooter = `\n</urlset>`;

const baseUrl = 'https://upwisetraining.com';
const today = new Date().toISOString().split('T')[0];

const urls = Array.from(routes).map(route => {
  // Give priority 1.0 to homepage, 0.8 to category pages, 0.6 to course pages
  let priority = '0.6';
  if (route === '/') priority = '1.0';
  else if (route === '/ignite' || route === '/elevate' || route === '/empower' || route === '/resources' || route === '/gallery') priority = '0.8';

  return `
  <url>
    <loc>${baseUrl}${route === '/' ? '' : route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
}).join('');

const sitemapContent = sitemapHeader + urls + sitemapFooter;

const publicDir = path.join(__dirname, 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir);
}

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapContent, 'utf8');
console.log('Successfully generated public/sitemap.xml with ' + routes.size + ' URLs.');
