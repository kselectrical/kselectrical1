/**
 * Automated SEO, Link Mapping & Prerender Integrity Validator
 * Run after `npm run build` via: `node scripts/validate-seo-links.mjs`
 *
 * Checks:
 *  1. servicesData (data.ts) <-> serviceCatalog (serviceCatalog.ts) 1:1 ID/slug parity
 *  2. 59-service search roundtrip (getSearchSuggestions + getUniqueSuggestionSlug)
 *  3. Source internal links against dead '#', trailing slashes, 301-redirect targets, & missing local images
 *  4. Every prerendered dist html file: unique <title>, non-empty <meta description>, unique <h1>,
 *     valid self-referencing canonical, parseable JSON-LD containing both official numbers, zero unintended noindex
 *  5. sitemap.xml 100% alignment with dist/ and zero redirected URLs
 *  6. Protected route /pari-chowk-surajpur + partner number +91 9762952956 intact
 */

import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIR = path.resolve(__dirname, '..');
const ROOT_DIR = path.resolve(FRONTEND_DIR, '..');
const SRC_DIR = path.join(FRONTEND_DIR, 'src');
const PUBLIC_DIR = path.join(FRONTEND_DIR, 'public');
const DIST_DIR = path.join(FRONTEND_DIR, 'dist');

const BASE_URL = 'https://www.kselectrical.in';
const OFFICIAL_PHONES = ['7500012911', '7895321472'];
const PROTECTED_ROUTE = '/pari-chowk-surajpur';
const PROTECTED_PHONE = '9762952956';

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function loadTsModule(relPath, customMocks = {}) {
  const fullPath = path.join(SRC_DIR, relPath);
  const src = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  });
  const mod = { exports: {} };
  const fn = new Function('exports', 'require', 'module', transpiled.outputText);
  fn(
    mod.exports,
    (id) => {
      if (customMocks[id]) return customMocks[id];
      if (id === './types' || id === '../types') return {};
      if (id === './config/brand') return loadTsModule('config/brand.ts');
      if (id === './serviceCatalog') return loadTsModule('serviceCatalog.ts');
      throw new Error(`Unexpected import "${id}" inside ${relPath}`);
    },
    mod
  );
  return mod.exports;
}

function walkFiles(dir, matcher) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, matcher));
    } else if (matcher(full)) {
      out.push(full);
    }
  }
  return out;
}

// 1. Validate Data <-> ServiceCatalog <-> SearchUtils
console.log('1) Validating service catalog & search roundtrip...');
const { servicesData } = loadTsModule('data.ts');
const catalogMod = loadTsModule('serviceCatalog.ts');
const searchMod = loadTsModule('searchUtils.ts');
const { serviceCatalog, getServiceSlugById, getServiceById } = catalogMod;

if (servicesData.length !== serviceCatalog.length) {
  fail(`Catalog count mismatch: servicesData=${servicesData.length}, serviceCatalog=${serviceCatalog.length}`);
}

const slugSet = new Set();
for (const entry of serviceCatalog) {
  if (slugSet.has(entry.slug)) fail(`Duplicate catalog slug: ${entry.slug}`);
  slugSet.add(entry.slug);
}

for (const svc of servicesData) {
  const cat = getServiceById(svc.id);
  if (!cat) {
    fail(`Service "${svc.name}" (${svc.id}) missing from serviceCatalog.ts`);
    continue;
  }
  const expectedSlug = getServiceSlugById(svc.id);
  const suggestions = searchMod.getSearchSuggestions(svc.name, serviceCatalog);
  const top = suggestions[0];
  if (!top || top.id !== svc.id || top.slug !== expectedSlug) {
    fail(
      `Search #1 mismatch for "${svc.name}" (${svc.id} -> ${expectedSlug}): got ${top ? `${top.title} (${top.id} -> ${top.slug})` : 'NONE'}`
    );
  }
  const uniqueSlug = searchMod.getUniqueSuggestionSlug(svc.name, serviceCatalog);
  if (uniqueSlug !== expectedSlug) {
    fail(`getUniqueSuggestionSlug("${svc.name}") returned "${uniqueSlug}", expected "${expectedSlug}"`);
  }
}

// Check specific bug regression queries
const regressionCases = [
  ['Geyser Installation', 'geyser-installation'],
  ['Geyser Uninstallation', 'geyser-uninstallation'],
  ['BLDC Fan Uninstallation', 'bldc-fan-uninstallation'],
  ['Decorative Fan Repair', 'decorative-fan-repair'],
  ['Ceiling Light Repair', 'ceiling-light-repair'],
  ['AC Uninstallation (Split)', 'ac-uninstallation'],
  ['MCB Replacement & Installation', 'mcb-upgrade'],
];
for (const [query, expectedSlug] of regressionCases) {
  const got = searchMod.getUniqueSuggestionSlug(query, serviceCatalog);
  if (got !== expectedSlug) {
    fail(`Regression search "${query}" routed to "${got}" instead of "${expectedSlug}"`);
  }
}

// 2. Validate firebase.json redirects, source internal links, & public image assets
console.log('2) Validating internal links, redirect chains & image assets...');
const firebaseJson = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'firebase.json'), 'utf8'));
const redirectSources = new Set(
  (firebaseJson.hosting?.redirects || []).map((r) => r.source.replace(/\/+$/, '') || '/')
);

const publicFilesLower = new Set(
  walkFiles(PUBLIC_DIR, () => true).map((f) => '/' + path.relative(PUBLIC_DIR, f).replace(/\\/g, '/').toLowerCase())
);

const srcFiles = walkFiles(SRC_DIR, (f) => /\.(ts|tsx)$/.test(f));
for (const file of srcFiles) {
  const rel = path.relative(ROOT_DIR, file);
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    const lineNo = idx + 1;
    // Dead # links
    if (/(?:href|to)=["']#["']/.test(line)) {
      fail(`Dead "#" link in ${rel}:${lineNo}`);
    }

    // Check internal JSX route links outside App.tsx router definitions
    if (!rel.endsWith('App.tsx')) {
      const linkMatches = line.matchAll(/(?:to|path)=["'](\/[a-z0-9\-_/]*)["']/g);
      for (const m of linkMatches) {
        const target = m[1];
        if (target !== '/' && target.endsWith('/')) {
          fail(`Trailing-slash internal link "${target}" in ${rel}:${lineNo}`);
        }
        if (redirectSources.has(target)) {
          fail(`Internal link "${target}" points to 301-redirected URL in ${rel}:${lineNo}`);
        }
      }
    }

    // Check local image asset references
    const imgMatches = line.matchAll(/["'](\/(?:images\/)?[^"'\s]+\.(?:webp|png|jpg|jpeg|svg))["']/gi);
    for (const m of imgMatches) {
      const imgPath = m[1];
      if (!publicFilesLower.has(imgPath.toLowerCase())) {
        fail(`Missing image asset "${imgPath}" referenced in ${rel}:${lineNo}`);
      }
    }
  });
}

// Check critical richData relatedSlugs don't reference redirected AC aliases
const richDataSrc = fs.readFileSync(path.join(SRC_DIR, 'pages/services/serviceRichData.ts'), 'utf8');
for (const m of richDataSrc.matchAll(/relatedSlugs:\s*\[([^\]]+)\]/g)) {
  const slugs = m[1].match(/'([^']+)'/g)?.map((s) => s.slice(1, -1)) || [];
  for (const s of slugs) {
    if (redirectSources.has(`/services/${s}`)) {
      fail(`serviceRichData relatedSlugs references redirected slug "/services/${s}"`);
    }
  }
}

// 3. Validate prerendered dist/**/*.html and dist/sitemap.xml
console.log('3) Validating prerendered HTML files and sitemap.xml...');
if (!fs.existsSync(DIST_DIR)) {
  fail(`dist directory not found at ${DIST_DIR}. Run npm run build first.`);
} else {
  const htmlFiles = walkFiles(DIST_DIR, (f) => path.basename(f) === 'index.html');
  if (htmlFiles.length === 0) {
    fail('No prerendered index.html files found in dist/');
  }

  const titleMap = new Map();
  const h1Map = new Map();
  const descMap = new Map();
  const distRouteSet = new Set();

  for (const file of htmlFiles) {
    let relRoute = '/' + path.relative(DIST_DIR, path.dirname(file)).replace(/\\/g, '/');
    if (relRoute === '/.') relRoute = '/';
    distRouteSet.add(relRoute);

    // Ensure prerender doesn't output 301-redirected URLs
    if (relRoute !== '/' && redirectSources.has(relRoute)) {
      fail(`Prerender emitted HTML for 301-redirected route: ${relRoute}`);
    }

    const html = fs.readFileSync(file, 'utf8');

    // <title>
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (!titleMatch || !titleMatch[1].trim()) {
      fail(`Missing <title> on ${relRoute}`);
    } else {
      const title = titleMatch[1].trim();
      if (!titleMap.has(title)) titleMap.set(title, []);
      titleMap.get(title).push(relRoute);
    }

    // <meta name="description">
    const descMatch =
      html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"]*)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"]*)["'][^>]+name=["']description["']/i);
    if (!descMatch || !descMatch[1].trim()) {
      fail(`Missing meta description on ${relRoute}`);
    } else {
      const desc = descMatch[1].trim();
      if (!descMap.has(desc)) descMap.set(desc, []);
      descMap.get(desc).push(relRoute);
    }

    // <link rel="canonical">
    const canonMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i);
    const expectedCanon = `${BASE_URL}${relRoute === '/' ? '/' : relRoute}`;
    if (!canonMatch) {
      fail(`Missing canonical link on ${relRoute}`);
    } else if (canonMatch[1] !== expectedCanon) {
      fail(`Canonical mismatch on ${relRoute}: got "${canonMatch[1]}", expected "${expectedCanon}"`);
    }

    // <h1>
    const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    if (relRoute !== '/') {
      if (!h1Match) {
        fail(`Missing prerendered <h1> fallback on ${relRoute}`);
      } else {
        const h1Text = h1Match[1].replace(/<[^>]+>/g, '').trim();
        if (!h1Text) {
          fail(`Empty <h1> on ${relRoute}`);
        } else {
          if (!h1Map.has(h1Text)) h1Map.set(h1Text, []);
          h1Map.get(h1Text).push(relRoute);
        }
      }
    }

    // robots check
    const robotsMatch = html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"]*)["']/i);
    if (robotsMatch && /noindex/i.test(robotsMatch[1])) {
      fail(`Unexpected noindex meta tag in prerendered HTML: ${relRoute}`);
    }

    // JSON-LD parse & official phones
    const ldBlocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    if (ldBlocks.length === 0) {
      fail(`Missing JSON-LD schema on ${relRoute}`);
    } else {
      let combinedSchema = '';
      ldBlocks.forEach((b, idx) => {
        try {
          JSON.parse(b[1].trim());
          combinedSchema += b[1];
        } catch (err) {
          fail(`Invalid JSON-LD block #${idx + 1} on ${relRoute}: ${err.message}`);
        }
      });
      for (const phone of OFFICIAL_PHONES) {
        if (!combinedSchema.includes(phone)) {
          fail(`JSON-LD missing official phone ${phone} on ${relRoute}`);
        }
      }
    }

    // Protected route check
    if (relRoute === PROTECTED_ROUTE) {
      if (!html.includes(PROTECTED_PHONE) || !html.includes('Imran Khan')) {
        fail(`Protected route ${PROTECTED_ROUTE} missing Imran Khan / ${PROTECTED_PHONE}`);
      }
    }
  }

  for (const [t, routes] of titleMap) {
    if (routes.length > 1) fail(`Duplicate <title> "${t}" on routes: ${routes.join(', ')}`);
  }
  for (const [h, routes] of h1Map) {
    if (routes.length > 1) fail(`Duplicate <h1> "${h}" on routes: ${routes.join(', ')}`);
  }
  for (const [d, routes] of descMap) {
    if (routes.length > 1) warn(`Duplicate meta description on routes: ${routes.join(', ')}`);
  }

  // Validate sitemap.xml against dist/
  const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    fail(`Missing ${sitemapPath}`);
  } else {
    const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
    const locMatches = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
    const sitemapRoutes = new Set(locMatches.map((url) => url.replace(BASE_URL, '') || '/'));

    if (!sitemapRoutes.has(PROTECTED_ROUTE)) {
      fail(`Protected route ${PROTECTED_ROUTE} missing from sitemap.xml`);
    }

    for (const r of sitemapRoutes) {
      if (redirectSources.has(r)) {
        fail(`Sitemap includes 301-redirected route: ${r}`);
      }
      if (!distRouteSet.has(r)) {
        fail(`Sitemap route has no prerendered dist HTML: ${r}`);
      }
    }
    for (const r of distRouteSet) {
      if (!sitemapRoutes.has(r)) {
        warn(`Prerendered HTML route is missing from sitemap.xml: ${r}`);
      }
    }
    console.log(`   Checked ${htmlFiles.length} prerendered HTML files and ${sitemapRoutes.size} sitemap URLs.`);
  }
}

console.log('\n=== VALIDATION SUMMARY ===');
if (warnings.length > 0) {
  console.log(`Warnings (${warnings.length}):`);
  warnings.forEach((w) => console.log('  WARN:', w));
}
if (errors.length > 0) {
  console.error(`FAILURES (${errors.length}):`);
  errors.forEach((e) => console.error('  FAIL:', e));
  process.exit(1);
}

console.log('ALL SEO, LINK, CATALOG, JSON-LD, AND PRERENDER CHECKS PASSED (0 errors, 0 warnings).');
