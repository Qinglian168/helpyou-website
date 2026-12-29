/* ============================================
   HELPYOU GROUP - Main JavaScript
   ============================================ */

// ==================== Shared Header & Footer ====================
function injectHeader() {
    var brands = window.brandList || ['Cisco', 'Fortinet', 'Dell', 'Juniper', 'Aruba', 'HPE', 'Huawei', 'H3C'];
    var brandNav = brands.slice(0, 8).map(function(b) {
        return '<li><a href="products.html?brand=' + encodeURIComponent(b) + '" class="nav-link" data-page="brand-' + b + '">' + b + '</a></li>';
    }).join('');

    var header = `
    <header class="header" id="header">
        <div class="header-container">
            <a href="index.html" class="logo">
                <img src="images/helpyou-logo-small.png" width="44" height="44" alt="HELPYOU GROUP" class="logo-img">
                <div class="logo-text">
                    <span class="logo-main">HELPYOU</span>
                    <span class="logo-sub">GROUP CO., LTD.</span>
                </div>
            </a>
            <nav class="nav-menu" id="navMenu" aria-label="主導航">
                <a href="index.html" class="nav-link" data-page="home" data-i18n="nav_home">首頁</a>
                <a href="products.html" class="nav-link" data-page="products" data-i18n="nav_products">產品</a>
                <a href="index.html#solutions" class="nav-link" data-page="solutions" data-i18n="nav_solutions">解決方案</a>
                <a href="news.html" class="nav-link" data-page="news" data-i18n="nav_news">新聞</a>
                <a href="about.html" class="nav-link" data-page="about" data-i18n="nav_about">關於我們</a>
                <a href="contact.html" class="nav-link" data-page="contact" data-i18n="nav_contact">聯絡我們</a>
            </nav>
            <div class="header-actions">
                <button type="button" class="lang-toggle" id="langToggle" onclick="toggleLang()" aria-label="切換語言 / Switch language">
                    <span id="langLabel">English</span>
                </button>
                <a href="contact.html" class="btn-quote" data-i18n="nav_getquote">獲取報價</a>
                <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" onclick="toggleMobileMenu()" aria-label="開啟或關閉選單" aria-controls="navMenu" aria-expanded="false">&#9776;</button>
            </div>
        </div>
    </header>`;

    var headerPlaceholder = document.getElementById('header-placeholder');
    if (headerPlaceholder) {
        headerPlaceholder.innerHTML = header;
    }
}

function injectFooter() {
    var brands = window.brandList || ['Cisco', 'Fortinet', 'Dell', 'Juniper', 'Aruba', 'HPE', 'Huawei', 'H3C'];
    var footerBrandSpans = brands.slice(0, 8).map(function(b) {
        return '<span class="brand-marquee-item" style="font-size: 1rem;">' + b + '</span>';
    }).join('');

    var footerBrandLinks = brands.slice(0, 8).map(function(b) {
        return '<li><a href="products.html?brand=' + encodeURIComponent(b) + '">' + b + '</a></li>';
    }).join('');

    var footer = `
    <footer class="footer">
        <div class="footer-container">
            <div class="footer-grid">
                <div>
                    <div class="footer-brand">
                        <div class="logo-text" style="flex-direction: row; gap: 8px;">
                            <span class="logo-main">HELPYOU GROUP CO., LTD.</span>
                        </div>
                    </div>
                    <p class="footer-desc" data-i18n="footer_about">鴻鵬集團有限公司是專業的企業級網路設備分銷商，提供全方位的網路通訊解決方案與技術支援服務。</p>
                    <div aria-hidden="true" style="display: flex; gap: 12px; flex-wrap: wrap;">
                        ` + footerBrandSpans + `
                    </div>
                </div>
                <div>
                    <h4 data-i18n="footer_products">產品中心</h4>
                    <ul class="footer-links">
                        ` + footerBrandLinks + `
                    </ul>
                </div>
                <div>
                    <h4 data-i18n="footer_company">公司</h4>
                    <ul class="footer-links">
                        <li><a href="about.html" data-i18n="nav_about">關於我們</a></li>
                        <li><a href="index.html#solutions" data-i18n="nav_solutions">解決方案</a></li>
                        <li><a href="news.html" data-i18n="nav_news">新聞</a></li>
                        <li><a href="contact.html" data-i18n="nav_contact">聯絡我們</a></li>
                        <li><a href="index.html#why" data-i18n="why_title">為什麼選擇我們</a></li>
                    </ul>
                </div>
                <div>
                    <h4 data-i18n="footer_contact">聯絡我們</h4>
                    <div class="footer-contact-item">
                        <span class="icon" aria-hidden="true">&#128205;</span>
                        <span data-i18n="contact_address_value">九龍新蒲崗太子道東704號新時代工貿商業中心31樓5-11室A03</span>
                    </div>
                    <div class="footer-contact-item">
                        <span class="icon" aria-hidden="true">&#9993;&#65039;</span>
                        <span><a href="mailto:info@helpyouinfo.com" style="color: rgba(255,255,255,0.6);">info@helpyouinfo.com</a></span>
                    </div>
                    <div class="footer-contact-item">
                        <span class="icon" aria-hidden="true">&#128222;</span>
                        <span><a href="tel:+8613713704797" style="color: rgba(255,255,255,0.6);">086-13713704797</a></span>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <span data-i18n="footer_rights">© 2026 鴻鵬集團有限公司. 保留所有權利.</span>
                <div>
                    <a href="privacy.html" style="color: rgba(255,255,255,0.6); text-decoration: none; margin-right: 20px;" data-i18n="footer_privacy">隱私政策</a>
                    <a href="terms.html" style="color: rgba(255,255,255,0.6); text-decoration: none;" data-i18n="footer_terms">服務條款</a>
                </div>
            </div>
        </div>
    </footer>`;

    var footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = footer;
    }
}

// ==================== Language Toggle ====================
function syncLangMeta() {
    // 独立英文静态文章页自带完整 head，避免 ?lang= 造成重复 URL
    if (/-en\.html$/i.test(window.location.pathname)) {
        document.documentElement.lang = 'en';
        return;
    }
    var lang = typeof getLang === 'function' ? getLang() : 'zh-TW';
    var isEn = lang === 'en';
    document.documentElement.lang = isEn ? 'en' : 'zh-Hant-HK';

    try {
        var url = new URL(window.location.href);
        if (isEn) url.searchParams.set('lang', 'en');
        else url.searchParams.delete('lang');
        var clean = url.pathname + url.search + url.hash;
        window.history.replaceState(null, '', clean);

        var canonical = document.querySelector('link[rel="canonical"]');
        if (canonical) canonical.href = url.origin + url.pathname + (isEn ? '?lang=en' : '');
        var ogUrl = document.querySelector('meta[property="og:url"]');
        if (ogUrl && canonical) ogUrl.content = canonical.href;
    } catch (e) { /* file:// 或非标准环境下忽略 */ }

    var desc = document.querySelector('meta[name="description"]');
    if (desc) {
        if (!isEn) {
            if (!desc.getAttribute('data-zh-desc')) desc.setAttribute('data-zh-desc', desc.content);
            desc.content = desc.getAttribute('data-zh-desc');
        } else {
            desc.content = 'Helpyou Group Co., Ltd. - Professional enterprise network equipment distributor since 2011. 50+ authorized brands including Cisco, Fortinet, Dell, Juniper, Aruba, HPE, NVIDIA and Yealink.';
        }
    }
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && isEn) {
        if (!ogTitle.getAttribute('data-zh-og')) ogTitle.setAttribute('data-zh-og', ogTitle.content);
        ogTitle.content = document.title;
    } else if (ogTitle && ogTitle.getAttribute('data-zh-og')) {
        ogTitle.content = ogTitle.getAttribute('data-zh-og');
    }
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
        if (isEn) {
            if (!ogDesc.getAttribute('data-zh-og-desc')) ogDesc.setAttribute('data-zh-og-desc', ogDesc.content);
            ogDesc.content = desc ? desc.content : ogDesc.content;
        } else {
            if (ogDesc.getAttribute('data-zh-og-desc')) ogDesc.content = ogDesc.getAttribute('data-zh-og-desc');
            else ogDesc.setAttribute('data-zh-og-desc', ogDesc.content);
        }
    }
    document.querySelectorAll('[data-article-id]').forEach(function(a) {
        var id = a.getAttribute('data-article-id');
        a.href = (isEn ? 'news-' + id + '-en.html' : 'news-' + id + '.html');
        a.textContent = isEn ? (a.getAttribute('data-article-en') || a.textContent) : (a.getAttribute('data-article-zh') || a.textContent);
    });
}

function toggleLang() {
    // 双语静态文章页直接切换到对应独立页面
    var m = window.location.pathname.match(/^(.*\/)?news-([a-z0-9-]+?)(-en)?\.html$/i);
    if (m) {
        var cur = (typeof getLang === 'function' ? getLang() : 'zh-TW');
        window.location.href = (m[1] || '/') + 'news-' + m[2] + (cur === 'zh-TW' ? '-en' : '') + '.html';
        return;
    }
    var newLang = (typeof getLang === 'function' ? getLang() : 'zh-TW') === 'zh-TW' ? 'en' : 'zh-TW';
    setLang(newLang);
    var langLabel = document.getElementById('langLabel');
    if (langLabel) langLabel.textContent = t('lang_label');
    syncLangMeta();
}

// ==================== Mobile Menu ====================
function toggleMobileMenu() {
    var navMenu = document.getElementById('navMenu');
    var btn = document.getElementById('mobileMenuBtn');
    if (navMenu) navMenu.classList.toggle('active');
    if (btn) btn.setAttribute('aria-expanded', navMenu && navMenu.classList.contains('active') ? 'true' : 'false');
}

// ==================== Active Nav ====================
function updateActiveNav() {
    var currentPage = document.body.getAttribute('data-page') || 'home';
    document.querySelectorAll('.nav-link').forEach(function(link) {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === currentPage) {
            link.classList.add('active');
        }
    });
}

// ==================== Scroll Header Effect ====================
function handleScroll() {
    var header = document.getElementById('header');
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
}

// ==================== Products Page Rendering ====================
var activeBrandFilter = 'all';
var activeCategoryFilter = 'all';

function renderProducts() {
    var grid = document.getElementById('productGrid');
    if (!grid) return;

    var data = window.productsData || productsData;
    var filtered = data;

    if (activeBrandFilter !== 'all') {
        filtered = filtered.filter(function(p) { return p.brand === activeBrandFilter; });
    }
    if (activeCategoryFilter !== 'all') {
        filtered = filtered.filter(function(p) { return p.category === activeCategoryFilter; });
    }

    if (filtered.length === 0) {
        grid.innerHTML = '<div class="no-results">' + t('no_results') + '</div>';
        var rc = document.getElementById('resultsCount');
        if (rc) rc.textContent = '0';
        return;
    }

    var rc = document.getElementById('resultsCount');
    if (rc) rc.textContent = filtered.length;

    grid.innerHTML = filtered.map(function(product) {
        var name = product.name[currentLang] || product.name['en'];
        var desc = product.desc[currentLang] || product.desc['en'];
        var catText = t('cat_' + product.category) || product.category;

        var specsHtml = product.specs.slice(0, 4).map(function(s) {
            return '<span class="spec-tag">' + s + '</span>';
        }).join('');

        var pageUrl = 'product-' + product.id + '.html';
        var imgHtml = product.image
            ? '<a href="' + pageUrl + '" aria-label="' + name.replace(/"/g, '&quot;') + ' 完整產品頁"><img class="product-img" src="' + product.image + '" width="400" height="300" alt="' + (product.brand + ' ' + name).replace(/"/g, '&quot;') + '" loading="lazy"></a>'
            : '<div class="product-image-bg ' + product.brandClass + '" aria-hidden="true"></div>';
        return '<article class="product-card animate-fade-in-up">' +
            '<div class="product-image">' +
                imgHtml +
                '<span class="product-brand-badge ' + product.brandClass + '">' + product.brand + '</span>' +
            '</div>' +
            '<div class="product-info">' +
                '<div class="product-category">' + catText + '</div>' +
                '<h3 class="product-name"><button type="button" class="product-name-btn" onclick="openProductModal(\'' + product.id + '\')">' + name + '</button></h3>' +
                '<p class="product-desc">' + desc + '</p>' +
                '<div class="product-specs">' + specsHtml + '</div>' +
                '<div class="product-actions">' +
                    '<button type="button" class="btn-inquire" onclick="inquireProduct(\'' + product.id + '\')">' + t('btn_inquire') + '</button>' +
                    '<button type="button" class="btn-details" onclick="openProductModal(\'' + product.id + '\')">' + t('btn_details') + '</button>' +
                '</div>' +
            '</div>' +
        '</article>';
    }).join('');
}

function setBrandFilter(brand) {
    activeBrandFilter = brand;
    document.querySelectorAll('.brand-filter-btn').forEach(function(btn) {
        var on = btn.getAttribute('data-brand') === brand;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    renderProducts();
}

function setCategoryFilter(category) {
    activeCategoryFilter = category;
    document.querySelectorAll('.category-filter-btn').forEach(function(btn) {
        var on = btn.getAttribute('data-cat') === category;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    renderProducts();
}

function initProductFilters() {
    var brandBar = document.getElementById('brandFilters');
    var catBar = document.getElementById('categoryFilters');
    if (!brandBar || !catBar) return;

    var brands = window.brandList || brandList;
    var data = window.productsData || productsData;

    // Brand filter buttons
    var brandHTML = '<button type="button" class="brand-filter-btn active" aria-pressed="true" data-brand="all" onclick="setBrandFilter(\'all\')">' + t('filter_all') + '</button>';
    brands.forEach(function(brand) {
        var count = data.filter(function(p) { return p.brand === brand; }).length;
        if (count > 0) {
            brandHTML += '<button type="button" class="brand-filter-btn" aria-pressed="false" data-brand="' + brand + '" onclick="setBrandFilter(\'' + brand + '\')">' +
                '<span class="brand-dot" aria-hidden="true" style="background: ' + (brandColors[brand] || '#007bff') + '"></span>' +
                ' ' + brand + ' (' + count + ')' +
            '</button>';
        }
    });
    brandBar.innerHTML = brandHTML;

    // Category filter buttons
    var categories = ['router', 'switch', 'ap', 'server', 'security', 'video'];
    var catHTML = '<button type="button" class="category-filter-btn active" aria-pressed="true" data-cat="all" onclick="setCategoryFilter(\'all\')">' + t('cat_all') + '</button>';
    categories.forEach(function(cat) {
        catHTML += '<button type="button" class="category-filter-btn" aria-pressed="false" data-cat="' + cat + '" onclick="setCategoryFilter(\'' + cat + '\')">' + t('cat_' + cat) + '</button>';
    });
    catBar.innerHTML = catHTML;

    // Check URL for brand filter
    var params = new URLSearchParams(window.location.search);
    var brandParam = params.get('brand');
    if (brandParam) {
        var matchBrand = brands.find(function(b) { return b.toLowerCase() === brandParam.toLowerCase(); });
        if (matchBrand) {
            setBrandFilter(matchBrand);
        }
    }
}

// ==================== Product Modal ====================
var _seoBackup = { title: null, desc: null, jsonld: null };

function buildProductKeywords(product) {
    var seo = product.seo || {};
    var kws = Array.isArray(seo.keywords) ? seo.keywords.slice() : [];
    // 自动补充默认关键词（如果用户没填够）
    if (kws.length < 3) {
        var auto = [product.brand, product.brand + ' ' + product.model, product.brand + product.model];
        var catMap = { router: '路由器', switch: '交換機', security: '防火牆', server: '伺服器', ap: '無線AP', phone: 'IP電話', ups: 'UPS電源' };
        if (catMap[product.category]) auto.push(product.brand + catMap[product.category]);
        auto.push('企業網路設備', '香港IT採購');
        if (seo.geoRegion) auto.push(seo.geoRegion + product.brand);
        auto.forEach(function (k) { if (kws.indexOf(k) < 0) kws.push(k); });
    }
    return kws;
}

function openProductModal(productId) {
    var data = window.productsData || productsData;
    var product = data.find(function(p) { return p.id === productId; });
    if (!product) return;

    var name = product.name[currentLang] || product.name['en'];
    var desc = product.desc[currentLang] || product.desc['en'];
    var catText = t('cat_' + product.category) || product.category;
    var seo = product.seo || {};

    // SEO meta 描述（自定义 > 产品描述）
    var seoDesc = (seo.metaDesc && (seo.metaDesc[currentLang] || seo.metaDesc['en'])) || desc;

    // ===== 注入 SEO meta 标签 =====
    _seoBackup.title = document.title;
    _seoBackup.descMeta = document.querySelector('meta[name="description"]');
    _seoBackup.descContent = _seoBackup.descMeta ? _seoBackup.descMeta.getAttribute('content') : '';

    document.title = name + ' - ' + product.brand + ' ' + product.model + ' | 鴻鵬集團';
    if (_seoBackup.descMeta) _seoBackup.descMeta.setAttribute('content', seoDesc);
    else {
        var m = document.createElement('meta');
        m.name = 'description';
        m.content = seoDesc;
        document.head.appendChild(m);
        _seoBackup.descMeta = m;
    }

    // keywords meta
    var keywords = buildProductKeywords(product);
    var kwMeta = document.querySelector('meta[name="keywords"]');
    _seoBackup.kwMeta = kwMeta;
    _seoBackup.kwContent = kwMeta ? kwMeta.getAttribute('content') : '';
    if (!kwMeta) {
        kwMeta = document.createElement('meta');
        kwMeta.name = 'keywords';
        document.head.appendChild(kwMeta);
    }
    kwMeta.setAttribute('content', keywords.join(', '));

    // ===== 注入 JSON-LD 结构化数据 (Product schema) =====
    var oldJsonLd = document.getElementById('product-jsonld');
    if (oldJsonLd) oldJsonLd.remove();

    var jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        'name': name,
        'brand': { '@type': 'Brand', 'name': product.brand },
        'model': product.model,
        'description': seoDesc,
        'category': catText,
        'image': product.image ? (product.image.startsWith('http') ? product.image : 'https://www.helpyouinfo.com/' + product.image) : undefined,
        'keywords': keywords.join(', '),
        'offers': {
            '@type': 'Offer',
            'availability': 'https://schema.org/InStock',
            'seller': { '@type': 'Organization', 'name': '鴻鵬集團有限公司 HelpYou Group' }
        }
    };
    if (seo.geoRegion) jsonLd.areaServed = seo.geoRegion;
    // 清理 undefined
    Object.keys(jsonLd).forEach(function (k) { if (jsonLd[k] === undefined) delete jsonLd[k]; });

    var scriptTag = document.createElement('script');
    scriptTag.type = 'application/ld+json';
    scriptTag.id = 'product-jsonld';
    scriptTag.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(scriptTag);

    // ===== 渲染 Modal =====
    var specsHtml = '<ul>' + product.specs.map(function(s) {
        return '<li>' + s + '</li>';
    }).join('') + '</ul>';

    var useCasesHtml = '';
    if (Array.isArray(product.useCases) && product.useCases.length) {
        useCasesHtml = '<div class="modal-specs" style="margin-top: 16px;">' +
            '<h4>' + (currentLang === 'en' ? 'Use Cases' : '适用场景') + '</h4>' +
            '<div style="display: flex; gap: 8px; flex-wrap: wrap;">' +
            product.useCases.map(function(u) { return '<span class="usecase-tag">' + u + '</span>'; }).join('') +
            '</div></div>';
    }

    // SEO 关键词标签展示
    var keywordsHtml = '';
    if (keywords.length) {
        keywordsHtml = '<div class="modal-specs" style="margin-top: 16px;">' +
            '<h4>' + (currentLang === 'en' ? 'Keywords' : '搜索关键词') + '</h4>' +
            '<div style="display: flex; gap: 6px; flex-wrap: wrap;">' +
            keywords.map(function(k) { return '<span class="keyword-tag">' + k + '</span>'; }).join('') +
            '</div></div>';
    }

    // GEO 地区展示
    var geoHtml = '';
    if (seo.geoRegion) {
        geoHtml = '<div style="margin-top: 12px; padding: 8px 12px; background: #f0f7ff; border-radius: 8px; font-size: 0.85rem; color: #1e40af;">' +
            '📍 ' + (currentLang === 'en' ? 'Service Area' : '服务地区') + '：' + seo.geoRegion + '</div>';
    }

    var modal = '<div class="modal-overlay active" id="productModal" role="dialog" aria-modal="true" aria-labelledby="productModalTitle" aria-describedby="productModalDesc" onclick="closeProductModal(event)">' +
        '<div class="modal-content" onclick="event.stopPropagation()">' +
            '<button type="button" class="modal-close" aria-label="關閉產品詳情" onclick="closeProductModal()">&#10005;</button>' +
            '<div class="product-image" style="height: 200px; margin: -40px -40px 24px; border-radius: 16px 16px 0 0;">' +
                (product.image ? '<img class="product-img" src="' + product.image + '" width="400" height="300" alt="' + (product.brand + ' ' + name).replace(/"/g, '&quot;') + '">' : '<div class="product-image-bg ' + product.brandClass + '" aria-hidden="true"></div>') +
                '<span class="product-brand-badge ' + product.brandClass + '">' + product.brand + '</span>' +
            '</div>' +
            '<div class="modal-product-brand ' + product.brandClass + '">' + product.brand + '</div>' +
            '<h2 class="modal-product-name" id="productModalTitle">' + name + '</h2>' +
            '<div class="modal-product-category">' + catText + ' &middot; ' + product.model + '</div>' +
            '<p class="modal-product-desc" id="productModalDesc">' + desc + '</p>' +
            '<div class="modal-specs">' +
                '<h4 data-i18n="modal_specs">' + t('modal_specs') + '</h4>' +
                specsHtml +
            '</div>' +
            useCasesHtml +
            keywordsHtml +
            geoHtml +
            '<div class="modal-cta">' +
                '<a href="mailto:info@helpyouinfo.com?subject=' + encodeURIComponent('Inquiry: ' + product.brand + ' ' + product.model) + '" class="btn-email">' +
                    '<span aria-hidden="true">&#9993;&#65039;</span> ' + t('modal_inquire_email') +
                '</a>' +
                '<a href="https://wa.me/8613713704797?text=' + encodeURIComponent('Inquiry: ' + product.brand + ' ' + product.model) + '" target="_blank" rel="noopener" class="btn-whatsapp">' +
                    '<span aria-hidden="true">&#128172;</span> ' + t('modal_inquire_whatsapp') +
                '</a>' +
            '</div>' +
        '</div>' +
    '</div>';

    // Remove existing modal
    var existing = document.getElementById('productModal');
    if (existing) existing.remove();

    window._modalReturnFocus = document.activeElement;
    document.body.insertAdjacentHTML('beforeend', modal);
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleModalKeydown);
    var closeBtn = document.querySelector('#productModal .modal-close');
    if (closeBtn) closeBtn.focus();
}

function handleModalKeydown(e) {
    var modal = document.getElementById('productModal');
    if (!modal) return;
    if (e.key === 'Escape') { e.preventDefault(); closeProductModal(); return; }
    if (e.key !== 'Tab') return;
    var focusable = modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
    if (!focusable.length) return;
    var first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

function closeProductModal(event) {
    if (event && event.target.closest('.modal-content') && !event.target.classList.contains('modal-close')) {
        return;
    }
    var modal = document.getElementById('productModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleModalKeydown);
        if (window._modalReturnFocus && typeof window._modalReturnFocus.focus === 'function') {
            window._modalReturnFocus.focus();
        }
        window._modalReturnFocus = null;
    }
    // 恢复原始 SEO meta
    if (_seoBackup.title) { document.title = _seoBackup.title; _seoBackup.title = null; }
    if (_seoBackup.descMeta && _seoBackup.descContent !== null) {
        _seoBackup.descMeta.setAttribute('content', _seoBackup.descContent);
    }
    if (_seoBackup.kwMeta && _seoBackup.kwContent !== null) {
        _seoBackup.kwMeta.setAttribute('content', _seoBackup.kwContent);
    }
    var jsonLd = document.getElementById('product-jsonld');
    if (jsonLd) jsonLd.remove();
    if (typeof applyTranslations === 'function') applyTranslations();
    syncLangMeta();
}

function inquireProduct(productId) {
    var data = window.productsData || productsData;
    var product = data.find(function(p) { return p.id === productId; });
    if (!product) return;

    var subject = 'Inquiry: ' + product.brand + ' ' + product.model;
    var body = currentLang === 'zh-TW'
        ? '您好，我對以下產品感興趣：\n\n品牌：' + product.brand + '\n型號：' + product.model + '\n產品：' + product.name['zh-TW'] + '\n\n請提供報價和交貨期。'
        : 'Hello, I am interested in the following product:\n\nBrand: ' + product.brand + '\nModel: ' + product.model + '\nProduct: ' + product.name['en'] + '\n\nPlease provide pricing and delivery time.';

    window.location.href = 'mailto:info@helpyouinfo.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}

// ==================== Contact Form ====================
function handleContactSubmit(event) {
    event.preventDefault();
    var form = event.target;
    var formData = new FormData(form);
    var name = formData.get('name');
    var email = formData.get('email');
    var phone = formData.get('phone');
    var company = formData.get('company');
    var product = formData.get('product');
    var message = formData.get('message');

    var subject = currentLang === 'zh-TW' ? '網站詢價 - ' + name : 'Website Inquiry - ' + name;
    var body = currentLang === 'zh-TW'
        ? '姓名：' + name + '\n郵箱：' + email + '\n電話：' + phone + '\n公司：' + company + '\n感興趣產品：' + product + '\n\n需求描述：\n' + message
        : 'Name: ' + name + '\nEmail: ' + email + '\nPhone: ' + phone + '\nCompany: ' + company + '\nProduct of Interest: ' + product + '\n\nMessage:\n' + message;

    window.location.href = 'mailto:info@helpyouinfo.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

    // Show success message
    var successDiv = document.getElementById('formSuccess');
    if (successDiv) {
        successDiv.style.display = 'block';
        successDiv.textContent = t('form_success');
        setTimeout(function() { successDiv.style.display = 'none'; }, 5000);
    }
    form.reset();
}

// ==================== Smooth Scroll for Hash Links ====================
function handleHashClick(e) {
    var link = e.target.closest('a[href^="index.html#"]');
    if (!link) return;

    var href = link.getAttribute('href');
    var hash = href.split('#')[1];

    // If we're already on index.html
    if (window.location.pathname.indexOf('index.html') !== -1 || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
        e.preventDefault();
        var target = document.getElementById(hash);
        if (target) {
            var headerHeight = 72;
            var top = target.offsetTop - headerHeight;
            window.scrollTo({ top: top, behavior: 'smooth' });
        }
    }
}

// ==================== Site Config (后台管理) ====================
// 应用后台发布的外观配置（颜色 / 布局），来自 js/config.js
function applySiteTheme() {
    var cfg = window.siteConfig;
    if (!cfg) return;
    var root = document.documentElement.style;
    var c = cfg.colors || {};
    if (c.primary) {
        root.setProperty('--primary', c.primary);
        root.setProperty('--primary-light', c.primary);
    }
    if (c.accent) {
        root.setProperty('--accent', c.accent);
        root.setProperty('--accent-light', c.accent);
        root.setProperty('--accent-dark', c.accent);
    }
    if (c.bgLight) root.setProperty('--bg-light', c.bgLight);
    if (c.border) root.setProperty('--border', c.border);

    var l = cfg.layout || {};
    if (l.radius) {
        root.setProperty('--radius-btn', l.radius);
        root.setProperty('--radius-card', l.radius);
    }
    if (l.containerWidth) root.setProperty('--container-width', l.containerWidth);
    if (l.headerDark === false) {
        document.body.setAttribute('data-header-light', 'true');
    }
}

// 应用后台发布的文字覆盖：写入 i18nData 后重新翻译
function applyTextOverrides() {
    var cfg = window.siteConfig;
    if (!cfg || !cfg.texts || !window.i18nData) return;
    ['zh-TW', 'en'].forEach(function (lang) {
        var map = cfg.texts[lang];
        if (!map || !window.i18nData[lang]) return;
        Object.keys(map).forEach(function (key) {
            if (map[key] !== '') window.i18nData[lang][key] = map[key];
        });
    });
}

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', function() {
    // Apply admin-published config first (colors/layout/text overrides)
    applySiteTheme();
    applyTextOverrides();

    // Inject header and footer
    injectHeader();
    injectFooter();

    // Initialize language (URL ?lang= takes precedence for crawlable language URLs)
    try {
        var urlLang = new URLSearchParams(window.location.search).get('lang');
        if (urlLang === 'en' || urlLang === 'zh-TW') localStorage.setItem('hy_lang', urlLang);
    } catch (e) { /* ignore */ }
    initLang();
    syncLangMeta();

    // Update language label
    var langLabel = document.getElementById('langLabel');
    if (langLabel) {
        langLabel.textContent = t('lang_label');
    }

    // Update active nav
    updateActiveNav();

    // Scroll handler
    window.addEventListener('scroll', handleScroll);

    // Hash link handler
    document.addEventListener('click', handleHashClick);

    // Initialize products page if applicable
    if (document.getElementById('productGrid')) {
        initProductFilters();
        renderProducts();
    }

    // Initialize news page if applicable
    if (document.getElementById('newsListContainer')) {
        if (typeof renderNewsList === 'function') {
            renderNewsList();
        }
    }

    // Initialize news detail page if applicable
    if (document.getElementById('newsDetailContainer')) {
        if (typeof renderNewsDetail === 'function') {
            renderNewsDetail();
        }
    }

    // Initialize contact form
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(function(link) {
        link.addEventListener('click', function() {
            var navMenu = document.getElementById('navMenu');
            if (navMenu) navMenu.classList.remove('active');
            var btn = document.getElementById('mobileMenuBtn');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        });
    });

    // Populate product select (contact page)
    populateProductSelect();

    // Handle hash on page load
    if (window.location.hash) {
        setTimeout(function() {
            var target = document.getElementById(window.location.hash.substring(1));
            if (target) {
                var headerHeight = 72;
                window.scrollTo({ top: target.offsetTop - headerHeight, behavior: 'smooth' });
            }
        }, 100);
    }
});

// ==================== Product Select (Contact Page) ====================
function populateProductSelect() {
    var select = document.getElementById('productSelect');
    if (!select) return;

    var lang = localStorage.getItem('hy_lang') || 'zh-TW';
    var i18nLang = lang === 'zh-TW' ? 'zh-TW' : 'en';
    var translations = window.i18nData ? window.i18nData[i18nLang] : {};
    var placeholder = (translations && translations['cat_all']) ? translations['cat_all'] : '請選擇產品（可留空）';

    var brands = window.brandList || ['Cisco', 'Fortinet', 'Dell', 'Juniper', 'Aruba', 'HPE', 'Huawei', 'H3C'];
    var data = window.productsData || (typeof productsData !== 'undefined' ? productsData : []);

    var html = '<option value="">' + placeholder + '</option>';

    brands.forEach(function(brand) {
        var brandProducts = data.filter(function(p) { return p.brand === brand; });
        if (brandProducts.length === 0) return;
        html += '<optgroup label="' + brand + '">';
        brandProducts.forEach(function(p) {
            var label = i18nLang === 'en' ? (p.name['en'] || p.model) : (p.name['zh-TW'] || p.model);
            html += '<option value="' + p.id + '">' + label + '</option>';
        });
        html += '</optgroup>';
    });

    select.innerHTML = html;
}

// Expose to global scope
window.populateProductSelect = populateProductSelect;
