(() => {
  'use strict';
  const config = window.MENU_CONFIG, products = window.MENU_DATA;
  const $ = s => document.querySelector(s);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const iconPaths = {
    wifi:'<path d="M2 8.8a15 15 0 0 1 20 0M5 12.8a10 10 0 0 1 14 0M8.5 16.4a5 5 0 0 1 7 0"/><circle cx="12" cy="20" r=".7"/>',
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    phone:'<path d="m7 3 3 5-2.5 2c1.2 3 3 4.8 6 6l2-2.5 5 3c0 3-2 5-5 4C9 19 5 15 3 8c-1-3 1-5 4-5Z"/>',
    drink:'<path d="M8 3h8"/><path d="M8.6 3c0 3.2 2 4.4 2 6.3 0 1.6-3.6 2.6-3.6 6.2C7 18.6 9.2 20 12 20s5-1.4 5-4.5c0-3.6-3.6-4.6-3.6-6.2 0-1.9 2-3.1 2-6.3"/><path d="M8.2 13.5h7.6"/><path d="M4.5 22h15"/>',
    food:'<circle cx="12.5" cy="12" r="6.2"/><circle cx="12.5" cy="12" r="3.3"/><path d="M2.5 3.5V8a1.6 1.6 0 0 0 3.2 0V3.5M4.1 9.6V20.5"/><path d="M21.5 3.5c-1.8.9-2.6 3.6-2.6 7h2.6v10"/>',
    cake:'<path d="M3 20h18v-8.5L3 15.5z"/><path d="M3 17.8h18"/><path d="M8 14.4v1.4M13 13.3v1.4M18 12.2v1.4"/><circle cx="17.5" cy="7.2" r="1.8"/><path d="M17.5 5.4c0-1.6 1-2.6 2.4-3"/>',
    hookah:'<path d="M9.6 2h4.8l-1 2.4h-2.8z"/><path d="M12 4.4v6.8M8.4 6.8h7.2"/><path d="M10.6 11.2c-2.4 1.7-3.6 3.8-3.6 5.8a5 5 0 0 0 10 0c0-2-1.2-4.1-3.6-5.8z"/><path d="M12.8 8.9c3.6-.3 7.2.4 7.2 3.6 0 1.6-.9 2.5-.9 3.8"/><path d="m18.2 16.2 1.8 1.6"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/><path d="M8 8.5a3.2 3.2 0 0 1 3-1.6"/>',
    arrowUp:'<path d="M12 20V4m-7 7 7-7 7 7"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    play:'<path d="M8 5v14l11-7z"/>',
    replay:'<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5"/>',
    back:'<path d="M19 12H5m6-6-6 6 6 6"/>',
    chevron:'<path d="m6 9 6 6 6-6"/>',
    flame:'<path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 3-5 5-5 8 0 4 3 7 7 7Z"/>',
    flag:'<path d="M5 21V4m0 0h11l-2 4 2 4H5"/>',
    link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || iconPaths.drink}</svg>`;
  const decorateIcons = (node = document) => node.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
  const translations = {
    az:{items:'MƏHSUL',back:'Geri',drinksSub:'Çay, qəhvə, kokteyl və təzə şirələr',foodSub:'Səhər yeməyindən əsas yeməklərə qədər',dessertsSub:'Şirin bir şeylə özünüzü sevindirin',hookahSub:'Premium tütün çeşidləri',replay:'Yenidən',language:'Dil',location:'Məkan',call:'Zəng',register:'Qeydiyyatdan keç',service:'XİDMƏT HAQQI 10%',menu:'MENYU',digital:'Rəqəmsal menyu',demo:'Demo versiya',drinks:'İçkilər',food:'Yeməklər',desserts:'Şirniyatlar',hookah:'Qəlyanlar',search:'Axtarış',empty:'Heç bir məhsul tapılmadı.',searchPlaceholder:'Məhsul və ya kateqoriya axtar…',searchTitle:'Menyuda axtarış',languages:'Dil seçimi',address:'ƏSAS ÜNVAN',openMap:'Google Xəritədə aç',ingredients:'Tərkibi',related:'Bu kateqoriyada',wifi:'Wi-Fi qoşulma',wifiEmpty:'Wi-Fi məlumatı üçün əməkdaşımıza müraciət edin.',copy:'Şifrəni kopyala',copied:'Şifrə kopyalandı',vacancy:'Vakansiya',vacancyText:'Vakansiyalar haqqında məlumat üçün bizimlə əlaqə saxlayın.',campaign:'Kampaniya',viewIngredients:'Tərkibinə bax',complaint:'Şikayət',complaintText:'Şikayət və təklifləriniz üçün bizimlə əlaqə saxlayın.',kcal:'kkal',close:'Bağla'},
    en:{items:'ITEMS',back:'Back',drinksSub:'Tea, coffee, mocktails and fresh juices',foodSub:'From breakfast to main courses',dessertsSub:'Sweet bites to treat yourself',hookahSub:'Premium tobacco selection',replay:'Replay',language:'Language',location:'Location',call:'Call',register:'Register',service:'SERVICE CHARGE 10%',menu:'MENU',digital:'Digital menu',demo:'Demo version',drinks:'Drinks',food:'Food',desserts:'Desserts',hookah:'Hookah',search:'Search',empty:'No products found.',searchPlaceholder:'Search products or categories…',searchTitle:'Search the menu',languages:'Choose language',address:'ADDRESS',openMap:'Open Google Maps',ingredients:'Ingredients',related:'In this category',wifi:'Wi-Fi connection',wifiEmpty:'Please ask our staff for Wi-Fi details.',copy:'Copy password',copied:'Password copied',vacancy:'Careers',vacancyText:'Contact us for information about available positions.',campaign:'Promotion',viewIngredients:'View ingredients',complaint:'Complaint',complaintText:'Please contact us with any complaints or suggestions.',kcal:'kcal',close:'Close'},
    ru:{items:'ПОЗ.',back:'Назад',drinksSub:'Чай, кофе, коктейли и свежие соки',foodSub:'От завтрака до основных блюд',dessertsSub:'Сладкое, чтобы порадовать себя',hookahSub:'Премиальные табаки',replay:'Повторить',language:'Язык',location:'Адрес',call:'Звонок',register:'Регистрация',service:'ОБСЛУЖИВАНИЕ 10%',menu:'МЕНЮ',digital:'Цифровое меню',demo:'Демо-версия',drinks:'Напитки',food:'Блюда',desserts:'Десерты',hookah:'Кальяны',search:'Поиск',empty:'Ничего не найдено.',searchPlaceholder:'Поиск блюда или категории…',searchTitle:'Поиск по меню',languages:'Выбор языка',address:'АДРЕС',openMap:'Открыть Google Карты',ingredients:'Состав',related:'В этой категории',wifi:'Подключение к Wi-Fi',wifiEmpty:'Пароль от Wi-Fi уточните у сотрудника.',copy:'Скопировать пароль',copied:'Пароль скопирован',vacancy:'Вакансии',vacancyText:'Свяжитесь с нами, чтобы узнать об открытых вакансиях.',campaign:'Акция',viewIngredients:'Посмотреть состав',complaint:'Жалоба',complaintText:'По жалобам и предложениям свяжитесь с нами.',kcal:'ккал',close:'Закрыть'},
    ar:{items:'منتج',back:'رجوع',drinksSub:'شاي وقهوة وكوكتيلات وعصائر طازجة',foodSub:'من الفطور إلى الأطباق الرئيسية',dessertsSub:'حلويات لتدليل نفسك',hookahSub:'تشكيلة تبغ فاخرة',replay:'إعادة',language:'اللغة',location:'الموقع',call:'اتصال',register:'التسجيل',service:'رسوم الخدمة ١٠٪',menu:'القائمة',digital:'قائمة رقمية',demo:'نسخة تجريبية',drinks:'مشروبات',food:'أطباق',desserts:'حلويات',hookah:'شيشة',search:'بحث',empty:'لم يتم العثور على منتجات.',searchPlaceholder:'ابحث في القائمة…',searchTitle:'البحث في القائمة',languages:'اختر اللغة',address:'العنوان',openMap:'افتح خرائط Google',ingredients:'المكونات',related:'في هذه الفئة',wifi:'شبكة Wi-Fi',wifiEmpty:'يرجى سؤال الموظف عن معلومات Wi-Fi.',copy:'نسخ كلمة المرور',copied:'تم النسخ',vacancy:'وظائف',vacancyText:'اتصل بنا للاستفسار عن الوظائف المتاحة.',campaign:'عرض',viewIngredients:'عرض المكونات',complaint:'شكوى',complaintText:'يرجى التواصل معنا بخصوص الشكاوى أو الاقتراحات.',kcal:'سعرة',close:'إغلاق'}
  };
  let language = 'az';
  try { language = localStorage.getItem('metropol-language') || 'az'; } catch (_) {}
  if (!translations[language]) language = 'az';
  const t = key => translations[language][key] || translations.az[key] || key;
  const hubs = [{key:'drinks',icon:'drink'},{key:'food',icon:'food'},{key:'desserts',icon:'cake'},{key:'hookah',icon:'hookah'}];
  const allCategories = config.categories;
  const categories = allCategories;
  const groupOf = category => {
    const idx = allCategories.indexOf(category);
    return idx <= 15 ? 'drinks' : idx <= 18 ? 'desserts' : idx === allCategories.length-1 ? 'hookah' : 'food';
  };
  let chosenGroup = window.innerWidth<1024?'food':'', activeCategory = categories[0], opener = null, sideGroup = groupOf(categories[0]);
  const countOf = c => products.filter(p=>p.category===c).length;
  const money = value => Number(value).toFixed(2) + ' ₼';
  const ingOf = p => (p.ingredients_i18n&&p.ingredients_i18n[language])||p.ingredients;
  const pick = (obj,fb) => (obj&&obj[language])||fb;
  const nameOf = p => pick(p.name_i18n,p.name);
  const cardOf = p => pick(p.cardName_i18n,p.cardName);
  const subOf = p => pick(p.subtitle_i18n,p.subtitle);
  const catOf = c => (language!=='az'&&config.categoryNames&&config.categoryNames[c]&&config.categoryNames[c][language])||c;
  const descOf = p => (p.description_i18n&&p.description_i18n[language])||p.description;
  const slug = category => 'category-' + categories.indexOf(category);
  const HUB_IMG={drinks:'assets/1778491446971-zg1tfhk.webp',food:'assets/1780674510462-kf4pmqu.webp',desserts:'assets/1778765331257-4ptolek.webp',hookah:'assets/1786722227863-r302oaw.webp'};
  function renderHubs() {
    $('#hubs').innerHTML = hubs.map(h=>`<button class="hub-tab ${chosenGroup===h.key?'selected':''}" data-group="${h.key}" aria-pressed="${chosenGroup===h.key}">${t(h.key)}</button>`).join('');
    $('#bottom-nav').innerHTML = [...hubs,{key:'search',icon:'search'}].map(h=>`<button class="${(chosenGroup||'drinks')===h.key?'active':''}" data-${h.key==='search'?'action="search"':'group="'+h.key+'"'}>${icon(h.icon)}<span>${t(h.key)}</span></button>`).join('');
  }
  const niceCat = n => n===n.toLocaleUpperCase(language)?(n=n.toLocaleLowerCase(language),n.charAt(0).toLocaleUpperCase(language)+n.slice(1)):n;
  function renderCategories() {
    $('#category-picker').hidden = !chosenGroup;
    $('#category-picker').innerHTML = categories.filter(c=>groupOf(c)===chosenGroup).map(c=>{const ps=products.filter(p=>p.category===c);return `<button class="cat-card" data-category="${esc(c)}"><img src="${(ps[0]||{}).image||'assets/placeholder.svg'}" alt="" loading="lazy"><span class="cat-count-label">${ps.length} ${t('items')}</span><span class="cat-text"><b>${esc(niceCat(catOf(c)))}</b><small>${ps.slice(0,3).map(p=>esc(nameOf(p))).join(' · ')}${ps.length>3?' …':''}</small></span></button>`}).join('');
    $('#sticky-categories').innerHTML = categories.map(c=>`<button data-category="${esc(c)}" class="${c===activeCategory?'active':''}"><img src="${(products.find(p=>p.category===c)||{}).image||'assets/placeholder.svg'}" alt="">${esc(catOf(c))}</button>`).join('');
  }
  function renderProducts() {
    $('#dish-grid').innerHTML = categories.map(c=>`<div class="section-divider" id="${slug(c)}" data-section="${esc(c)}"><h2>${esc(catOf(c))}</h2></div>` + products.filter(p=>p.category===c).map(p=>`<button class="dish" data-product="${p.id}" aria-label="${esc(nameOf(p))}, ${money(p.price)}"><img src="${p.image}" alt="${esc(nameOf(p))}" loading="lazy" decoding="async"><span class="dish-copy"><h3>${esc(cardOf(p))}</h3>${p.subtitle?`<span class="dish-subtitle">${esc(subOf(p))}</span>`:''}<span class="dish-price" style="display:block">${money(p.price)}</span></span></button>`).join('')).join('');
  }
  function renderSidebar() {
    const side=$('#wide-sidebar'); if(!side) return;
    const logo=$('.hero-logo img');
    side.innerHTML=`<div class="side-script" aria-label="NarHub">NarHub</div><span class="demo-badge">${t('demo')}</span>${logo?`<img class="side-logo" src="${logo.getAttribute('src')}" alt="${esc(logo.alt)}">`:''}<div class="side-actions"><button data-action="wifi" aria-label="Wi-Fi">${icon('wifi')}</button><button data-action="language" aria-label="${t('language')}">${icon('globe')}</button><button data-action="location" aria-label="${t('location')}">${icon('pin')}</button><a href="tel:${config.phone}" aria-label="${t('call')}">${icon('phone')}</a></div><button class="side-search" data-action="search">${icon('search')}<span>${t('searchPlaceholder')}</span></button><div class="side-groups">${hubs.map(h=>`<button data-side-group="${h.key}" class="${sideGroup===h.key?'active':''}">${t(h.key)}</button>`).join('')}</div><nav class="side-categories" aria-label="${t('menu')}">${categories.filter(c=>groupOf(c)===sideGroup).map(c=>`<button data-category="${esc(c)}" class="side-card ${c===activeCategory?'active':''}"><img src="${(products.find(p=>p.category===c)||{}).image||'assets/placeholder.svg'}" alt="" loading="lazy"><span class="sc-count">${countOf(c)} ${t('items')}</span><span class="sc-name">${esc(niceCat(catOf(c)))}</span></button>`).join('')}</nav>`;
  }
  function setLanguage(code) {
    language=code; try{localStorage.setItem('metropol-language',code)}catch(_){}
    document.documentElement.lang=code;
    document.documentElement.dir=code==='ar'?'rtl':'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
    renderHubs(); renderCategories(); renderSidebar(); renderProducts();
    const cv=$('#cat-view');if(cv&&!cv.hidden&&cv.dataset.category)openCatView(cv.dataset.category);
  }
  function openCatView(c){
    const v=$('#cat-view'),ps=products.filter(p=>p.category===c),hero=(ps[1]||ps[0]||{}).image||'assets/placeholder.svg';
    const sub=p=>{const i=ingOf(p);return i&&i.length?i.slice(0,4).join(', '):(descOf(p)||'')};
    v.innerHTML=`<div class="cv-head"><button class="cv-back" data-cat-back aria-label="${t('back')}">${icon('back')}</button><h2>${esc(niceCat(catOf(c)))}</h2></div><div class="cv-hero"><img src="${hero}" alt=""><p>${ps.length} ${t('items').toLocaleLowerCase(language)}</p></div><div class="cv-list">${ps.map(p=>`<button class="cv-item" data-product="${p.id}"><img src="${p.image}" alt="" loading="lazy"><span class="cv-tx"><b>${esc(nameOf(p))}</b>${sub(p)?`<small>${esc(sub(p))}</small>`:''}<strong>${money(p.price)}</strong></span><span class="cv-go">${icon('chevron')}</span></button>`).join('')}</div>`;
    v.dataset.category=c;v.hidden=false;v.scrollTop=0;document.body.classList.add('cat-open');
  }
  function closeCatView(){const v=$('#cat-view');v.hidden=true;delete v.dataset.category;document.body.classList.remove('cat-open');}
  function chooseGroup(group) {
    chosenGroup=group;renderHubs();renderCategories();
    $('#menu-panel').scrollIntoView({behavior:'smooth',block:'start'});
  }
  let navLock=0;
  function goCategory(category) {
    activeCategory=category;navLock=Date.now()+1200;
    chosenGroup=groupOf(category); sideGroup=chosenGroup; renderHubs(); renderCategories(); renderSidebar();
    document.getElementById(slug(category)).scrollIntoView({behavior:'smooth',block:'start'});
  }
  function openUtility(content) {
    const dialog=$('#utility-dialog');
    opener=document.activeElement;
    $('#utility-content').innerHTML=content;
    decorateIcons(dialog);dialog.showModal();document.body.classList.add('modal-open');
  }
  function utility(action) {
    if(action==='wifi')openUtility(`<h2>${t('wifi')}</h2>${config.wifiName?`<p>${esc(config.wifiName)}</p><p>${esc(config.wifiPassword)}</p><button class="copy-button" data-copy-wifi>${t('copy')}</button>`:`<p>${t('wifiEmpty')}</p>`}`);
    if(action==='location')openUtility(`<h2>${t('location')}</h2><span class="address-label">${t('address')}</span><p>${esc(config.address)}</p><a class="modal-link" href="${config.mapUrl}" target="_blank" rel="noopener">${t('openMap')}</a>`);
    if(action==='language')openUtility(`<h2>${t('languages')}</h2>${[['az','Azərbaycan dili'],['ru','Русский'],['en','English'],['ar','العربية']].map(([c,n])=>`<button class="language-choice ${c===language?'current':''}" data-language="${c}" lang="${c}">${n}</button>`).join('')}`);
    if(action==='complaint')openUtility(`<h2>${t('complaint')}</h2><p>${t('complaintText')}</p><a class="modal-link" href="tel:${config.phone}">${t('call')}</a>`);
    if(action==='search') {
      openUtility(`<h2>${t('searchTitle')}</h2><input class="search-input" id="search-input" type="search" placeholder="${t('searchPlaceholder')}" autocomplete="off" aria-label="${t('search')}"><div class="search-results" id="search-results"></div>`);
      search('');$('#search-input').focus();
    }
  }
  const normalize = text => text.toLocaleLowerCase('az').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/ə/g,'e');
  function search(query) {
    const q=normalize(query.trim());
    const found=products.filter(p=>normalize(p.name+' '+Object.values(p.name_i18n||{}).join(' ')+' '+p.category+' '+catOf(p.category)).includes(q));
    $('#search-results').innerHTML=found.length?found.map(p=>`<button class="search-result" data-product="${p.id}"><img src="${p.image}" alt="" loading="lazy"><span>${esc(nameOf(p))}<strong>${money(p.price)}</strong></span></button>`).join(''):`<p>${t('empty')}</p>`;
  }
  function closeDialog(dialog) {
    dialog.querySelectorAll('video').forEach(v=>v.pause());
    dialog.close();
    if(!document.querySelector('dialog[open]'))document.body.classList.remove('modal-open');
  }
  function openProduct(id) {
    const p=products.find(p=>p.id===Number(id));if(!p)return;
    if($('#utility-dialog').open)closeDialog($('#utility-dialog'));
    const d=$('#product-dialog'), related=products.filter(x=>x.category===p.category&&x.id!==p.id), inCat=products.filter(x=>x.category===p.category), ing=ingOf(p), desc=descOf(p);
    if(d.open)d.querySelectorAll('video').forEach(v=>v.pause());
    opener=document.activeElement;
    const hasExtra=p.video||p.ingredients.length;
    $('#product-content').innerHTML=`<div class="product-media"><img src="${p.image}" alt="${esc(nameOf(p))}">${p.video?`<video src="${esc(p.video)}" poster="${p.image}" muted playsinline loop preload="metadata" hidden aria-label="${esc(nameOf(p))} videosu"></video><div class="swipe-hint" aria-hidden="true">${icon('chevron')}</div><button class="media-play" data-toggle-ingredients aria-expanded="false">${icon('play')}<span>${t('viewIngredients')}</span></button>${p.labels&&p.labels.length===ing.length?`<div class="media-labels" hidden>${p.labels.map((l,i)=>{if(l.x!=null)return `<div class="ml-pt" style="left:${Math.min(86,Math.max(14,l.x))}%;top:${l.y+7}%">${esc(ing[i])}</div>`;const side=l.x!=null?(l.x<45?'l':l.x>55?'r':(i%2?'r':'l')):(i%2?'r':'l');const end=l.x!=null?(side==='l'?l.x-9:l.x+9):(side==='l'?33:67);return `<div class="ml ml-${side}" style="top:${l.y}%;${side==='l'?`left:3%;right:${100-end}%`:`right:3%;left:${end}%`}"><span>${esc(ing[i])}</span><i></i></div>`}).join('')}</div>`:''}<button class="media-replay" data-replay hidden>${icon('replay')}<span>${t('replay')}</span></button>`:''}</div><button class="product-close" data-close aria-label="${t('close')}"><span class="icon-back">${icon('back')}</span><span class="icon-close">${icon('close')}</span></button><div class="product-sheet"><div class="sheet-handle"></div>${hasExtra?`<button class="ingredients-toggle" data-toggle-ingredients aria-expanded="false">${t('viewIngredients')}${icon('chevron')}</button>`:''}<div class="product-category">${esc(catOf(p.category))}<span class="cat-count"> · ${inCat.indexOf(p)+1} / ${inCat.length}</span></div><div class="product-card"><h2>${esc(nameOf(p))}</h2><strong class="price-pill">${money(p.price)}</strong></div>${p.ingredients.length?`<div class="ingredients-panel" hidden><h3 class="related-title">${t('ingredients')}</h3><ul class="ingredient-list">${ingOf(p).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}${p.description?`<p class="product-description">${esc(descOf(p))}</p>`:''}${related.length?`<div class="related-block"><h3 class="related-title">${t('related')}</h3><div class="related-list">${related.map(x=>`<button class="related-item" data-product="${x.id}"><img src="${x.image}" alt="" loading="lazy">${esc(nameOf(x))}<strong>${money(x.price)}</strong></button>`).join('')}</div></div>`:''}<a class="sheet-call" href="tel:${config.phone}">${t('call')}</a><div class="dw-body">${ing.length?`<h3 class="dw-title">${t('ingredients')}</h3><ul class="dw-ing">${ing.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:(desc?`<p class="dw-desc">${esc(desc)}</p>`:'')}</div><div class="dw-foot"><button class="dw-complaint" data-action="complaint">${icon('flag')}<span>${t('complaint')}</span></button></div>${inCat.length>1?`<div class="dw-strip">${inCat.map(x=>`<button class="dw-card${x.id===p.id?' current':''}" data-product="${x.id}"><img src="${x.image}" alt="" loading="lazy"><span><b>${esc(nameOf(x))}</b><strong>${money(x.price)}</strong></span></button>`).join('')}</div>`:''}<div class="product-meta"><span class="kcal">${icon('flame')}${p.kcal?`${esc(p.kcal)} ${t('kcal')}`:'—'}</span><button class="complaint" data-action="complaint">${icon('flag')}${t('complaint')}</button></div></div>`;
    d.classList.remove('video-mode');
    if(!d.open)d.showModal();d.scrollTop=0;document.body.classList.add('modal-open');
    const strip=$('#product-content .dw-strip'),cur=strip&&strip.querySelector('.current');
    if(strip&&cur){strip.style.scrollBehavior='auto';strip.scrollLeft+=cur.getBoundingClientRect().left-strip.getBoundingClientRect().left-(strip.clientWidth-cur.offsetWidth)/2;strip.style.scrollBehavior='';}
    if(window.innerWidth>=1024)playDesktopVideo();
    history.replaceState(null,'','#product-'+p.id);
  }
  function openStory(index) {
    const s=config.stories[index];
    if(index===2){chooseGroup('drinks');return;}
    openUtility(`<h2>${index===0?t('campaign'):t('vacancy')}</h2><img src="${index===0?config.banner:s.image}" alt="${esc(s.title)}" style="width:100%;border-radius:18px;max-height:50vh;object-fit:contain">${index===0?`<a class="modal-link" href="${config.loyaltyUrl}" target="_blank" rel="noopener">${t('register')}</a>`:`<p>${t('vacancyText')}</p><a class="modal-link" href="tel:${config.phone}">${t('call')}</a>`}`);
  }
  $('#call-link').href='tel:'+config.phone;
  if($('#stories'))$('#stories').innerHTML=config.stories.map((s,i)=>`<button class="story" data-story="${i}"><img src="${s.image}" alt=""><span>${esc(s.title)}</span></button>`).join('');
  renderProducts();setLanguage(language);decorateIcons();
  document.addEventListener('click',event=> {
    const btn=event.target.closest('button');if(!btn)return;
    if(btn.hasAttribute('data-close')){closeDialog(btn.closest('dialog'));return;}
    if(btn.hasAttribute('data-toggle-ingredients')){toggleIngredients(btn);return;}
    if(btn.dataset.sideGroup){sideGroup=btn.dataset.sideGroup;renderSidebar();const first=categories.find(c=>groupOf(c)===sideGroup);if(first)goCategory(first);return;}
    if(btn.hasAttribute('data-replay')){playDesktopVideo();return;}
    if(btn.dataset.product){openProduct(btn.dataset.product);return;}
    if(btn.dataset.group){chooseGroup(btn.dataset.group);return;}
    if(btn.hasAttribute('data-cat-back')){closeCatView();return;}
    if(btn.dataset.category){if(window.innerWidth<1024&&btn.closest('#category-picker')){openCatView(btn.dataset.category);return;}goCategory(btn.dataset.category);return;}
    if(btn.dataset.action){utility(btn.dataset.action);return;}
    if(btn.dataset.language){setLanguage(btn.dataset.language);closeDialog($('#utility-dialog'));return;}
    if(btn.dataset.story!==undefined){openStory(Number(btn.dataset.story));return;}
    if(btn.hasAttribute('data-copy-wifi'))navigator.clipboard?.writeText(config.wifiPassword).then(()=>toast(t('copied'))).catch(()=>toast(config.wifiPassword));
  });
  document.addEventListener('input',event=>{if(event.target.id==='search-input')search(event.target.value)});
  document.querySelectorAll('dialog').forEach(d=>{
    d.addEventListener('click',event=>{if(event.target===d){const r=d.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeDialog(d)}});
    d.addEventListener('close',()=>{d.querySelectorAll('video').forEach(v=>v.pause());if(!document.querySelector('dialog[open]'))document.body.classList.remove('modal-open');if(d.id==='product-dialog')history.replaceState(null,'',location.pathname+location.search);opener?.focus?.({preventScroll:true})});
    d.addEventListener('cancel',()=>d.querySelectorAll('video').forEach(v=>v.pause()));
  });
  $('#back-top').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  let scrollQueued=false;
  window.addEventListener('scroll',()=>{
    if(scrollQueued)return;scrollQueued=true;
    requestAnimationFrame(()=>{
      scrollQueued=false;$('#back-top').hidden=window.scrollY<400;
      const gridTop=$('#dish-grid').getBoundingClientRect().top;
      $('#sticky-categories').classList.toggle('visible',gridTop<45);
      let current=categories[0];
      document.querySelectorAll('[data-section]').forEach(el=>{if(el.getBoundingClientRect().top<100)current=el.dataset.section});
      if(current!==activeCategory){activeCategory=current;if(Date.now()<navLock)return;if(groupOf(current)!==sideGroup){sideGroup=groupOf(current);renderSidebar();}document.querySelectorAll('#wide-sidebar .side-categories button').forEach(b=>b.classList.toggle('active',b.dataset.category===current));document.querySelectorAll('#sticky-categories button').forEach(b=>b.classList.toggle('active',b.dataset.category===current));const active=$('#sticky-categories .active');if(active){const rail=$('#sticky-categories');rail.scrollLeft=active.offsetLeft-(rail.clientWidth-active.clientWidth)/2;}}
    });
  },{passive:true});
  function placeLabels(){
    const v=$('#product-content video'),ml=$('#product-content .media-labels');
    if(!v||!ml||!v.videoWidth)return;const box=v.parentElement,bw=box.clientWidth,bh=box.clientHeight;
    const k=getComputedStyle(v).objectFit==='contain'?Math.min(bw/v.videoWidth,bh/v.videoHeight):Math.max(bw/v.videoWidth,bh/v.videoHeight);
    const w=v.videoWidth*k,h=v.videoHeight*k;
    Object.assign(ml.style,{left:(bw-w)/2+'px',top:(bh-h)/2+'px',width:w+'px',height:h+'px'});ml.style.setProperty('--lw',w+'px');
  }
  function hideVideoExtras(){const ml=$('#product-content .media-labels'),rb=$('#product-content .media-replay');if(ml)ml.hidden=true;if(rb)rb.hidden=true;}
  function playDesktopVideo(){
    const v=$('#product-content video'),img=$('#product-content .product-media img'),rb=$('#product-content .media-replay'),ml=$('#product-content .media-labels');
    if(!v)return;
    v.loop=false;v.hidden=false;if(img)img.style.visibility='hidden';hideVideoExtras();
    const fit=()=>v.classList.toggle('wide',v.videoWidth>v.videoHeight);if(v.readyState>=1)fit();else v.addEventListener('loadedmetadata',fit,{once:true});
    const done=()=>{if(rb)rb.hidden=false;if(ml){ml.hidden=false;placeLabels();}};
    v.onended=done;
    v.currentTime=0;v.play().catch(()=>{const end=()=>{v.currentTime=Math.max(0,v.duration-.05);done();};if(v.readyState>=1)end();else v.addEventListener('loadedmetadata',end,{once:true});});
  }
  window.addEventListener('resize',placeLabels);
  function toggleIngredients(btn){
    const open=btn.getAttribute('aria-expanded')!=='true';document.querySelectorAll('#product-content [data-toggle-ingredients]').forEach(b=>b.setAttribute('aria-expanded',open));
    const panel=$('#product-content .ingredients-panel');if(panel)panel.hidden=!open;
    const v=$('#product-content video'),img=$('#product-content .product-media img');
    if(v){if(open)playDesktopVideo();else{v.pause();v.hidden=true;if(img)img.style.visibility='';hideVideoExtras();}}
  }
  function setVideoMode(on){
    const d=$('#product-dialog'),v=$('#product-content video'),img=$('#product-content .product-media img');
    if(!v||d.classList.contains('video-mode')===on)return;
    const toggle=$('#product-content [data-toggle-ingredients]'),ingOpen=toggle&&toggle.getAttribute('aria-expanded')==='true';
    d.classList.toggle('video-mode',on);
    if(on){d.scrollTop=0;playDesktopVideo();}
    else if(!ingOpen){v.pause();v.hidden=true;if(img)img.style.visibility='';hideVideoExtras();}
    setTimeout(placeLabels,450);
  }
  (()=>{
    const d=$('#product-dialog');let y0=null,atTop=false;
    d.addEventListener('touchstart',e=>{if(window.innerWidth>=1024||e.touches.length>1){y0=null;return;}y0=e.touches[0].clientY;atTop=d.scrollTop<=0;},{passive:true});
    d.addEventListener('touchend',e=>{
      if(y0===null)return;const dy=e.changedTouches[0].clientY-y0;y0=null;
      if(dy>70&&atTop&&!d.classList.contains('video-mode'))setVideoMode(true);
      else if(dy<-70&&d.classList.contains('video-mode'))setVideoMode(false);
    },{passive:true});
    d.addEventListener('close',()=>d.classList.remove('video-mode'));
    d.addEventListener('click',e=>{if(e.target.closest('.swipe-hint'))setVideoMode(false);});
  })();
  function toast(text){$('#toast').textContent=text;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),2200)}
  const initial=location.hash.match(/^#product-(\d+)$/);if(initial)openProduct(initial[1]);
})();
