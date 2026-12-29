#!/usr/bin/env node
/**
 * HELPYOU GROUP - Static SEO Builder
 * 读取 js/products.js，生成 29 个独立静态产品页与 sitemap.xml。
 * 后台 admin.html 更新 products.js 后，重新运行：node scripts/build-seo.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const BASE = 'https://www.helpyouinfo.com';
const TODAY = new Date().toISOString().slice(0, 10);

const CAT = {
  router: '企業級路由器', switch: '網路交換機', ap: '無線AP設備', server: 'AI運算伺服器',
  security: '網路安全設備', video: '視訊會議系統', phone: 'IP電話', ups: 'UPS電源'
};

const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// 在隔离上下文中执行 products.js，直接取得官方数据源
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/products.js'), 'utf8'), ctx);
const products = ctx.window.productsData || [];
if (!products.length) throw new Error('products.js 中未找到 productsData');

const MAIN_PAGES = [
  { loc: '/', priority: '1.0', changefreq: 'weekly' },
  { loc: '/products.html', priority: '0.9', changefreq: 'weekly' },
  { loc: '/about.html', priority: '0.7', changefreq: 'monthly' },
  { loc: '/news.html', priority: '0.7', changefreq: 'weekly' },
  { loc: '/contact.html', priority: '0.8', changefreq: 'monthly' },
  { loc: '/privacy.html', priority: '0.3', changefreq: 'yearly' },
  { loc: '/terms.html', priority: '0.3', changefreq: 'yearly' }
];

function productPage(p) {
  const zhName = p.name['zh-TW'] || p.name.en;
  const enName = p.name.en || zhName;
  const zhDesc = p.desc['zh-TW'] || p.desc.en || '';
  const enDesc = p.desc.en || zhDesc;
  const catText = CAT[p.category] || p.category;
  const pageName = 'product-' + p.id + '.html';
  const url = BASE + '/' + pageName;
  const metaDesc = `${zhName} - ${zhDesc} ${p.brand} ${p.model} 規格、報價與企業採購諮詢｜鴻鵬集團`;
  const imgUrl = p.image ? BASE + '/' + p.image.replace(/^\//, '') : BASE + '/images/hero-bg-hk.jpg';
  const keywords = [p.brand, p.brand + ' ' + p.model, zhName, catText, '企業網路設備', '網路設備採購', '香港IT採購'];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        '@id': url + '#product',
        name: zhName,
        alternateName: enName,
        description: zhDesc,
        sku: p.id,
        mpn: p.model,
        keywords: keywords.join(', '),
        brand: { '@type': 'Brand', name: p.brand },
        category: catText,
        image: imgUrl,
        offers: {
          '@type': 'Offer',
          url: url,
          priceCurrency: 'USD',
          seller: { '@id': BASE + '/#organization' }
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首頁', item: BASE + '/' },
          { '@type': 'ListItem', position: 2, name: '產品目錄', item: BASE + '/products.html' },
          { '@type': 'ListItem', position: 3, name: zhName, item: url }
        ]
      }
    ]
  };

  const siblings = products
    .filter((x) => x.brand === p.brand && x.id !== p.id)
    .slice(0, 5)
    .map((x) => `<li><a href="product-${x.id}.html">${esc(x.name['zh-TW'] || x.name.en)}</a></li>`)
    .join('');

  const specs = (p.specs || [])
    .map((s) => `<li class="spec-tag">${esc(s)}</li>`)
    .join('');

  const mailto = 'mailto:info@helpyouinfo.com?subject=' +
    encodeURIComponent('產品詢價：' + p.brand + ' ' + p.model);
  const wa = 'https://wa.me/8613713704797?text=' +
    encodeURIComponent('您好，想詢問 ' + p.brand + ' ' + p.model + ' 的報價與交期。');

  return `<!DOCTYPE html>
<html lang="zh-Hant-HK">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="index, follow">
    <meta name="description" content="${esc(metaDesc)}">
    <meta name="keywords" content="${esc(keywords.join(','))}">
    <title>${esc(zhName)} | ${esc(p.brand)} ${esc(p.model)} - 鴻鵬集團</title>
    <link rel="canonical" href="${url}">
    <link rel="alternate" hreflang="zh-Hant-HK" href="${url}">
    <link rel="alternate" hreflang="en" href="${url}?lang=en">
    <link rel="alternate" hreflang="x-default" href="${url}">
    <meta property="og:type" content="product">
    <meta property="og:site_name" content="HELPYOU GROUP CO., LTD.">
    <meta property="og:locale" content="zh_HK">
    <meta property="og:title" content="${esc(zhName)} | 鴻鵬集團">
    <meta property="og:description" content="${esc(zhDesc)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${imgUrl}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="css/style.css">
    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
    </script>
</head>
<body data-page="products">
    <a class="skip-link" href="#main">跳至主要內容</a>
    <div id="header-placeholder"></div>

    <main id="main">
        <div class="page-header" style="margin-top: 72px;">
            <h1>${esc(zhName)}</h1>
            <p lang="en" style="font-size: 1rem; color: var(--text-medium);">${esc(enName)}</p>
            <div class="breadcrumb">
                <a href="index.html">首頁</a>
                <span class="sep">›</span>
                <a href="products.html">產品目錄</a>
                <span class="sep">›</span>
                <a href="products.html?brand=${encodeURIComponent(p.brand)}">${esc(p.brand)}</a>
                <span class="sep">›</span>
                <span class="current">${esc(p.model)}</span>
            </div>
        </div>

        <section class="section" style="padding-top: 40px;">
            <div class="section-container product-detail-grid">
                <div style="background:#ffffff; border:1px solid var(--border); border-radius:16px; padding:24px;">
                    ${p.image ? `<img src="${esc(p.image)}" width="400" height="300" alt="${esc(p.brand + ' ' + zhName)}" style="width:100%; height:auto; border-radius:10px;">` : `<div class="product-image-bg ${esc(p.brandClass)}" aria-hidden="true" style="height:260px; border-radius:10px;"></div>`}
                    <div style="margin-top:16px; text-align:center; color:var(--text-medium); font-size:0.9rem;">${esc(p.brand)} · ${esc(catText)} · ${esc(p.model)}</div>
                </div>
                <div>
                    <div class="product-category">${esc(catText)}</div>
                    <p class="feature-desc" style="font-size:1.05rem; color:var(--text-dark); margin-bottom:16px;">${esc(zhDesc)}</p>
                    <p class="feature-desc" lang="en" style="margin-bottom:24px;">${esc(enDesc)}</p>
                    <h2 style="font-size:1.25rem; margin-bottom:12px;">主要規格</h2>
                    <ul class="product-specs product-detail-specs">${specs}</ul>
                    <div class="hero-buttons" style="justify-content:flex-start; margin-top:28px;">
                        <a href="contact.html" class="btn-primary">索取報價 &rarr;</a>
                        <a href="${esc(mailto)}" class="btn-secondary">電郵諮詢</a>
                        <a href="${esc(wa)}" target="_blank" rel="noopener" class="btn-secondary">WhatsApp 諮詢</a>
                    </div>
                    <p style="margin-top:20px; font-size:0.85rem; color:var(--text-light);">所有型號、規格與交期以正式報價單為準；支援全球物流與原廠保固。</p>
                </div>
            </div>
        </section>

        ${siblings ? `<section class="section section-gray">
            <div class="section-container">
                <h2 class="section-title" style="font-size:1.6rem; margin-bottom:20px;">${esc(p.brand)} 其他相關產品</h2>
                <ul class="related-product-list">${siblings}</ul>
            </div>
        </section>` : ''}
    </main>

    <div id="footer-placeholder"></div>
    <script src="js/config.js"></script>
    <script src="js/i18n.js"></script>
    <script src="js/products.js"></script>
    <script src="js/main.js"></script>
    <script src="js/analytics.js"></script>
</body>
</html>
`;
}

// 生成产品静态页
products.forEach((p) => {
  fs.writeFileSync(path.join(ROOT, 'product-' + p.id + '.html'), productPage(p), 'utf8');
});

// ==================== 静态双语文章页 ====================
const newsCtx = { window: {}, URLSearchParams };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/news.js'), 'utf8'), newsCtx);
const news = (newsCtx.window.newsData || []).slice().sort((a, b) => new Date(b.date) - new Date(a.date));

const CAT_LABEL = {
  product: { 'zh-TW': '產品資訊', en: 'Product Info' },
  company: { 'zh-TW': '公司動態', en: 'Company News' },
  industry: { 'zh-TW': '行業趨勢', en: 'Industry Trends' }
};

function normalizeFaq(raw) {
  // 确保「答：」「A:」始终独立成段（WCAG 与 GEO FAQ 规范）
  return String(raw || '').replace(/\n(答：)/g, '\n\n$1').replace(/\n(A:)/g, '\n\n$1');
}

function renderBlocks(raw, lang, isEn) {
  return normalizeFaq(raw).split(/\n\n+/).map((block) => {
    const b = block.trim();
    if (!b) return '';
    if (b.startsWith('H2:')) return `<h2>${esc(b.slice(3))}</h2>`;
    if (b.startsWith('H3:')) return `<h3>${esc(b.slice(3))}</h3>`;
    if (b.startsWith(isEn ? 'Q:' : '問：')) return `<p class="faq-question"><strong>${esc(b)}</strong></p>`;
    if (b.startsWith(isEn ? 'A:' : '答：')) return `<p class="faq-answer">${esc(b)}</p>`;
    if (b.startsWith('TIP:')) return `<p class="news-tip">${esc(b.slice(4))}</p>`;
    return `<p>${esc(b)}</p>`;
  }).join('\n');
}

function extractFaq(raw, isEn) {
  const blocks = normalizeFaq(raw).split(/\n\n+/).map((x) => x.trim());
  const out = [];
  for (let i = 0; i < blocks.length - 1; i++) {
    if (blocks[i].startsWith(isEn ? 'Q:' : '問：') && blocks[i + 1].startsWith(isEn ? 'A:' : '答：')) {
      out.push({
        question: blocks[i].replace(/^(Q:|問：)/, ''),
        answer: blocks[i + 1].replace(/^(A:|答：)/, '')
      });
    }
  }
  return out;
}

function articlePage(item, isEn) {
  const lang = isEn ? 'en' : 'zh-Hant-HK';
  const zhFile = 'news-' + item.id + '.html';
  const enFile = 'news-' + item.id + '-en.html';
  const file = isEn ? enFile : zhFile;
  const url = BASE + '/' + file;
  const title = item.title[isEn ? 'en' : 'zh-TW'];
  const summary = item.summary[isEn ? 'en' : 'zh-TW'];
  const content = item.content[isEn ? 'en' : 'zh-TW'];
  const cat = CAT_LABEL[item.category] ? CAT_LABEL[item.category][isEn ? 'en' : 'zh-TW'] : item.category;
  const pageTitle = isEn ? title + ' | Helpyou Group Co., Ltd.' : title + ' | 鴻鵬集團有限公司';
  const home = isEn ? 'Home' : '首頁';
  const newsLabel = isEn ? 'Events & News' : '最新消息';
  const relatedLabel = isEn ? 'Related Articles' : '相關文章';
  const internalLabel = isEn ? 'Explore More' : '延伸閱讀與服務';
  const ctaTitle = isEn ? 'Need a Quotation or Selection Support?' : '需要選型建議與報價？';
  const ctaBody = isEn
    ? 'Helpyou Group supplies genuine enterprise networking, AI computing and collaboration equipment with global logistics and engineering support.'
    : '鴻鵬集團提供原廠正品的企業網路設備、AI運算伺服器與智慧會議方案，支援全球物流與技術選型服務。';
  const ctaBtn = isEn ? 'Request a Quote' : '索取報價';
  const faq = extractFaq(content, isEn);

  const kwMatch = String(item.content['zh-TW'] || '').match(/H3:相關產品與選型覆蓋範圍\s*\n\n([\s\S]*?)\n\nH3:常見問題/);
  const kwList = kwMatch ? kwMatch[1].split(/[、；;]/).map((x) => x.trim()).filter(Boolean).slice(0, 60) : [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': BASE + '/#organization',
        name: 'Helpyou Group Co., Ltd. (鴻鵬集團有限公司)',
        url: BASE + '/',
        logo: BASE + '/images/helpyou-logo-small.png',
        email: 'info@helpyouinfo.com',
        telephone: '+86-137-1370-4797',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Unit A03, Rooms 5-11, 31/F, New Trend Centre, 704 Prince Edward Road East, San Po Kong, Kowloon',
          addressLocality: 'Hong Kong, China',
          addressCountry: 'CN'
        }
      },
      {
        '@type': 'Article',
        '@id': url + '#article',
        headline: title,
        description: summary,
        datePublished: item.date,
        dateModified: TODAY,
        inLanguage: lang,
        image: BASE + '/images/hero-bg-hk.jpg',
        mainEntityOfPage: url,
        keywords: kwList.length ? kwList.join(', ') : (summary + ' ' + title).slice(0, 240),
        author: { '@id': BASE + '/#organization' },
        publisher: { '@id': BASE + '/#organization' },
        articleSection: cat
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: home, item: BASE + '/' },
          { '@type': 'ListItem', position: 2, name: newsLabel, item: BASE + '/news.html' },
          { '@type': 'ListItem', position: 3, name: title, item: url }
        ]
      },
      ...(faq.length ? [{
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer }
        }))
      }] : [])
    ]
  };

  const related = news.filter((n) => n.id !== item.id)
    .sort((a, b) => (b.category === item.category ? 1 : 0) - (a.category === item.category ? 1 : 0))
    .slice(0, 3)
    .map((n) => `<li><a href="${isEn ? 'news-' + n.id + '-en.html' : 'news-' + n.id + '.html'}">${esc(n.title[isEn ? 'en' : 'zh-TW'])}</a></li>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="index, follow">
    <meta name="description" content="${esc(summary)}">
    <title>${esc(pageTitle)}</title>
    <link rel="canonical" href="${url}">
    <link rel="alternate" hreflang="zh-Hant-HK" href="${BASE}/${zhFile}">
    <link rel="alternate" hreflang="en" href="${BASE}/${enFile}">
    <link rel="alternate" hreflang="x-default" href="${BASE}/${zhFile}">
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="HELPYOU GROUP CO., LTD.">
    <meta property="og:locale" content="${isEn ? 'en_US' : 'zh_HK'}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(summary)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${BASE}/images/hero-bg-hk.jpg">
    <meta property="article:published_time" content="${item.date}">
    <meta property="article:section" content="${esc(cat)}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="css/style.css">
    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
    </script>
</head>
<body data-page="news-detail">
    <a class="skip-link" href="#main">${isEn ? 'Skip to main content' : '跳至主要內容'}</a>
    <div id="header-placeholder"></div>

    <main id="main">
        <div class="page-header" style="margin-top: 72px;">
            <h1>${esc(title)}</h1>
            <p>${esc(summary)}</p>
            <div class="breadcrumb">
                <a href="index.html">${home}</a>
                <span class="sep">›</span>
                <a href="news.html">${newsLabel}</a>
                <span class="sep">›</span>
                <span class="current">${esc(cat)}</span>
            </div>
        </div>

        <section class="news-page-section">
            <div class="section-container" style="max-width: 900px;">
                <article class="news-detail-article">
                    <div class="news-detail-meta">
                        <time class="news-date" datetime="${item.date}">${item.date}</time>
                        <span class="news-category-tag">${esc(cat)}</span>
                    </div>
                    <div class="news-detail-content article-content">
${renderBlocks(content, lang, isEn)}
                    </div>
                    <nav class="article-internal-links" aria-label="${internalLabel}">
                        <h2>${internalLabel}</h2>
                        <ul>
                            <li><a href="products.html">${isEn ? 'Product Catalog' : '產品目錄'}</a></li>
                            <li><a href="product-cisco-01.html">${isEn ? 'Cisco ISR 4451 Enterprise Router' : 'Cisco ISR 4451 企業級路由器'}</a></li>
                            <li><a href="product-cisco-02.html">${isEn ? 'Cisco Catalyst 9300 Series Switch' : 'Cisco Catalyst 9300 系列交換機'}</a></li>
                            <li><a href="contact.html">${isEn ? 'Contact & Request a Quote' : '聯絡我們與索取報價'}</a></li>
                        </ul>
                    </nav>
                </article>

                <div class="article-related">
                    <h2>${relatedLabel}</h2>
                    <ul class="related-product-list">${related}</ul>
                </div>
            </div>
        </section>

        <section class="cta-section">
            <div class="cta-container">
                <h2 class="cta-title">${ctaTitle}</h2>
                <p class="cta-subtitle">${ctaBody}</p>
                <div class="hero-buttons" style="justify-content: center;">
                    <a href="contact.html" class="btn-primary">${ctaBtn} &rarr;</a>
                    <a href="products.html" class="btn-secondary">${isEn ? 'Browse Products' : '瀏覽產品'}</a>
                </div>
            </div>
        </section>
    </main>

    <div id="footer-placeholder"></div>
    <script src="js/config.js"></script>
    <script src="js/i18n.js"></script>
    <script src="js/products.js"></script>
    <script src="js/news.js"></script>
    <script src="js/main.js"></script>
    <script src="js/analytics.js"></script>
</body>
</html>
`;
}

news.forEach((item) => {
  fs.writeFileSync(path.join(ROOT, 'news-' + item.id + '.html'), articlePage(item, false), 'utf8');
  fs.writeFileSync(path.join(ROOT, 'news-' + item.id + '-en.html'), articlePage(item, true), 'utf8');
});

// 生成 sitemap.xml
const urls = [
  ...MAIN_PAGES,
  ...products.map((p) => ({ loc: '/product-' + p.id + '.html', priority: '0.7', changefreq: 'monthly' })),
  ...news.flatMap((n) => [
    { loc: '/news-' + n.id + '.html', priority: '0.8', changefreq: 'monthly' },
    { loc: '/news-' + n.id + '-en.html', priority: '0.7', changefreq: 'monthly' }
  ])
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${BASE}${u.loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap, 'utf8');
console.log(`Generated ${products.length} product pages + ${news.length * 2} article pages + sitemap.xml (${urls.length} URLs)`);
