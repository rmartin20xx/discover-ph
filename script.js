const destinations = [
  {
    region: "MIMAROPA · Luzon",
    group: "Luzon",
    title1: "EL NIDO",
    title2: "PALAWAN",
    desc: "Towering limestone cliffs, crystal-clear lagoons, and secluded white-sand coves make El Nido one of the world's finest island escapes.",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1600&q=80",
    bestTime: "November – May",
    highlights: "Big Lagoon, Secret Beach, Nacpan Beach"
  },
  {
    region: "Caraga · Mindanao",
    group: "Mindanao",
    title1: "CLOUD 9",
    title2: "SIARGAO",
    desc: "The surfing capital of the Philippines, blessed with emerald palm forests, tidal rock pools, and vibrant island-hopping lagoons.",
    image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1600&q=80",
    bestTime: "March – October",
    highlights: "Cloud 9 Boardwalk, Sugba Lagoon, Magpupungko"
  },
  {
    region: "Western Visayas",
    group: "Visayas",
    title1: "WHITE BEACH",
    title2: "BORACAY",
    desc: "World-renowned powdery white sand, calm turquoise waters, and golden sunsets that glow across the horizon.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    bestTime: "November – April",
    highlights: "White Beach, Puka Shell Beach, Ariel's Point"
  },
  {
    region: "Cagayan Valley · Luzon",
    group: "Luzon",
    title1: "ROLLING HILLS",
    title2: "BATANES",
    desc: "Dramatic cliffside pastures, historic stone houses, and peaceful lighthouses overlooking the meeting of two seas.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80",
    bestTime: "March – May",
    highlights: "Marlboro Hills, Basco Lighthouse, Sabtang Island"
  },
  {
    region: "Central Visayas",
    group: "Visayas",
    title1: "CHOCOLATE",
    title2: "BOHOL",
    desc: "Iconic geological mounds, serene river cruises, and white-sand reefs inhabited by gentle tarsiers and thriving marine life.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
    bestTime: "December – May",
    highlights: "Chocolate Hills, Loboc River, Panglao Island"
  },
  {
    region: "Central Visayas",
    group: "Visayas",
    title1: "KAWASAN",
    title2: "CEBU",
    desc: "Turquoise tiered waterfalls, thrilling canyoneering routes, and historic coastal heritage blended into one vibrant island.",
    image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1600&q=80",
    bestTime: "January – May",
    highlights: "Kawasan Falls, Moalboal Sardine Run, Oslob"
  }
];

const packages = [
  { name: "Palawan Island Hopper", duration: "4D / 3N", price: "₱14,900", desc: "El Nido Tours A & C, beachfront resort stay, and airport transfers.", image: destinations[0].image },
  { name: "Siargao Surf & Chill", duration: "4D / 3N", price: "₱12,500", desc: "Guided surf lessons, Tri-Island hopping, and Magpupungko tide pools.", image: destinations[1].image },
  { name: "Boracay Sunset Escape", duration: "3D / 2N", price: "₱11,800", desc: "Station 2 hotel, paraw sailing at sunset, and land tour.", image: destinations[2].image },
  { name: "Batanes Heritage Loop", duration: "4D / 3N", price: "₱19,500", desc: "North & South Batan plus Sabtang Island stone-house villages.", image: destinations[3].image },
  { name: "Bohol Country & Sea", duration: "3D / 2N", price: "₱9,900", desc: "Chocolate Hills, Loboc River lunch cruise, and Balicasag snorkeling.", image: destinations[4].image },
  { name: "Cebu Waterfall Adventure", duration: "3D / 2N", price: "₱10,200", desc: "Kawasan canyoneering, Moalboal reef dive, and city heritage tour.", image: destinations[5].image }
];

const offers = [
  { title: "Island Escape 20% Off", code: "ISLAND20", desc: "Valid on all 4D/3N Palawan and Siargao packages booked this season." },
  { title: "Early Bird Boracay", code: "BORACAY15", desc: "Save 15% on Station 1–2 beachfront stays when booking 30 days ahead." },
  { title: "Barkada Group Deal", code: "BARKADA4", desc: "Book for 4 travelers and get ₱2,000 off your total domestic package." }
];

// Discover PH v2 — static demo, no booking or live pricing backend.
'use strict';
const $ = id => document.getElementById(id);
const all = selector => Array.from(document.querySelectorAll(selector));
const routes = ['home','destinations','holidays','flights','offers','contact'];
const savedKey = 'discover-ph:saved:v2';
let saved = new Set();
let persistent = true;
try {
  const value = JSON.parse(localStorage.getItem(savedKey) || '[]');
  if (Array.isArray(value)) saved = new Set(value.filter(id => destinations.some(d => d.title2 === id)));
} catch { persistent = false; }
let currentIndex = 0, activeFilter = 'All', toastTimer, previousFocus = null;
const modal = $('locationModal');
const formatMoney = n => new Intl.NumberFormat('en-PH',{style:'currency',currency:'PHP',maximumFractionDigits:0}).format(n);
const fallbackImage = 'landscape-placeholder.svg';
function photo(img, url) {
  img.onerror = () => { img.onerror = null; img.src = fallbackImage; img.alt = 'Illustrative landscape placeholder'; };
  img.src = url;
}
function showToast(message) {
  clearTimeout(toastTimer);
  $('toast').textContent = message;
  $('toast').classList.add('show');
  toastTimer = setTimeout(() => $('toast').classList.remove('show'), 3500);
}
function animateCards(scope) {
  if (!scope || !scope.closest('.active-view') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  scope.querySelectorAll('.queue-card, .card-item').forEach((card, i) => {
    card.classList.remove('card-enter');
    // Reset only the entrance animation; hover and focus transitions stay independent.
    void card.offsetWidth;
    card.style.setProperty('--card-delay', `${Math.min(i, 5) * 55}ms`);
    card.classList.add('card-enter');
  });
}
function toggleSaved(d) {
  const adding = !saved.has(d.title2);
  adding ? saved.add(d.title2) : saved.delete(d.title2);
  try { localStorage.setItem(savedKey, JSON.stringify([...saved])); }
  catch { persistent = false; }
  updateBookmark();
  renderDestinations(false);
  showToast(`${adding ? 'Saved' : 'Removed'} ${d.title2}${persistent ? '.' : ' (this session only).'}`);
}
function updateBookmark() {
  const d = destinations[currentIndex], yes = saved.has(d.title2);
  $('bookmarkBtn').setAttribute('aria-pressed', String(yes));
  $('bookmarkBtn').setAttribute('aria-label', `${yes ? 'Remove saved' : 'Save'} ${d.title2}`);
  $('bookmarkBtn').title = yes ? 'Remove saved destination' : 'Save destination';
  $('savedCount').textContent = `(${saved.size})`;
}
// V5: one continuous rail moves by an equal distance in both directions.
const slideMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const slideEase = 'cubic-bezier(.4,0,.2,1)';
let slideAnimations = [], railBusy = false, pendingSlides = [];
const wrapIndex = i => (i % destinations.length + destinations.length) % destinations.length;
function slideAnimate(node, frames, duration, delay=0) {
  const animation = node.animate(frames, {duration, delay, easing:slideEase, fill:'both'});
  slideAnimations.push(animation);
  animation.onfinish = () => { animation.cancel(); slideAnimations = slideAnimations.filter(a=>a!==animation); };
  return animation;
}
function clearSlideVisuals() {
  slideAnimations.forEach(a=>a.cancel()); slideAnimations=[];
  $('queueGhosts').replaceChildren(); $('cardQueue').classList.remove('rail-moving');
  $('heroBgOutgoing').style.opacity='0'; railBusy=false;
}
function stopSlideAnimations() { pendingSlides=[]; clearSlideVisuals(); scheduleAutoplay(); }
function makeQueueCard(idx) {
  const item=destinations[idx], card=document.createElement('button');
  card.type='button'; card.className='queue-card'; card.dataset.slide=String(idx);
  card.style.backgroundImage=`url('${item.image}'), url('${fallbackImage}')`;
  card.setAttribute('aria-label', `Show ${item.title2}`);
  card.innerHTML=`<span class="queue-index">${String(idx+1).padStart(2,'0')}</span><span class="queue-card-info"><span>${item.group}</span><strong>${item.title2}</strong></span>`;
  card.addEventListener('click',()=>{goToSlide(idx,1);$('discoverBtn').focus({preventScroll:true});});
  return card;
}
// V6: reserve the tallest region, title and description on every screen.
// This holds the CTA, rail and pagination steady even when Batanes wraps.
function stabilizeHeroDetails() {
  const details=$('heroDetails'), width=details.getBoundingClientRect().width;
  if(!width) return;
  const selectors=['.place-box','.hero-heading','.desc'];
  const probe=details.cloneNode(true);
  probe.removeAttribute('id'); probe.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
  probe.inert=true; probe.setAttribute('aria-hidden','true');
  Object.assign(probe.style,{position:'absolute',visibility:'hidden',pointerEvents:'none',top:'0',left:'0',width:`${width}px`,maxWidth:'none',minHeight:'0',height:'auto',flex:'none'});
  const measured=selectors.map(sel=>probe.querySelector(sel));
  measured.forEach(el=>el.style.minHeight='0px');
  details.parentElement.append(probe);
  const maxima=selectors.map(()=>0);
  destinations.forEach(d=>{
    probe.querySelector('.place-box .text').textContent=d.region;
    probe.querySelector('.title-1').textContent=d.title1;
    probe.querySelector('.title-2').textContent=d.title2;
    probe.querySelector('.desc').textContent=d.desc;
    measured.forEach((el,i)=>maxima[i]=Math.max(maxima[i],el.getBoundingClientRect().height));
  });
  probe.remove(); details.style.minHeight='';
  selectors.forEach((sel,i)=>details.querySelector(sel).style.minHeight=`${Math.ceil(maxima[i])}px`);
}
function renderSlider(direction=0, oldIndex=currentIndex, steps=1, duration=620) {
  const d=destinations[currentIndex], queue=$('cardQueue'), bg=$('heroBg'), outgoing=$('heroBgOutgoing');
  const oldCards=Array.from(queue.children);
  const animated=!!direction && oldCards.length>0 && !slideMotion.matches && typeof queue.animate==='function' && $('view-home').classList.contains('active-view');
  const oldBackground=bg.style.backgroundImage, oldScroll=queue.scrollLeft;
  clearSlideVisuals();
  bg.style.backgroundImage=`url('${d.image}'), url('${fallbackImage}')`;
  $('heroRegion').textContent=d.region;
  $('heroTitle1').textContent=d.title1;
  $('heroTitle2').textContent=d.title2;
  $('heroDesc').textContent=d.desc;
  $('slideNumber').textContent=`${String(currentIndex+1).padStart(2,'0')} / ${String(destinations.length).padStart(2,'0')}`;
  $('progressBar').style.width=`${(currentIndex+1)/destinations.length*100}%`;
  const nextCards=Array.from({length:3},(_,i)=>{
    const idx=wrapIndex(currentIndex+i+1);
    return oldCards.find(card=>card.dataset.slide===String(idx)) || makeQueueCard(idx);
  });
  const focusWasInQueue=queue.contains(document.activeElement);
  nextCards.forEach(card=>card.classList.remove('card-enter'));
  queue.replaceChildren(...nextCards);
  queue.scrollLeft=oldScroll;
  if(focusWasInQueue) $('discoverBtn').focus({preventScroll:true});
  updateBookmark();
  if(!animated) return;
  const ghosts=$('queueGhosts'), first=nextCards[0];
  const cardHeight=first.offsetHeight;
  // Use the exact fractional slot spacing rather than rounded offsetWidth.
  const stride=nextCards[1].offsetLeft-first.offsetLeft;
  const exactStride=parseFloat(getComputedStyle(queue).columnGap)+parseFloat(getComputedStyle(first).width);
  const distance=(Number.isFinite(exactStride)?exactStride:stride)*steps;
  const rail=document.createElement('div'); rail.className='carousel-motion-rail';
  const queueStyle=getComputedStyle(queue);
  Object.assign(rail.style,{left:`${parseFloat(queueStyle.paddingLeft)-queue.scrollLeft}px`,top:`${first.offsetTop}px`,gap:queueStyle.columnGap});
  const startIndex=direction>0?oldIndex:currentIndex;
  for(let i=0;i<3+steps;i++){
    const card=makeQueueCard(wrapIndex(startIndex+i+1));
    card.classList.add('rail-card'); card.tabIndex=-1;
    Object.assign(card.style,{width:getComputedStyle(first).width,minWidth:'0',height:`${cardHeight}px`});
    rail.append(card);
  }
  ghosts.append(rail);queue.classList.add('rail-moving');railBusy=true;
  const start=direction>0?0:-distance, end=direction>0?-distance:0;
  const movement=slideAnimate(rail,[{translate:`${start}px 0px`},{translate:`${end}px 0px`}],duration);
  outgoing.style.backgroundImage=oldBackground;
  slideAnimate(outgoing,[{opacity:1},{opacity:0}],duration);
  slideAnimate(bg,[{scale:1.035},{scale:1}],duration);
  const copy=[$('heroRegion'),$('heroTitle1'),$('heroTitle2'),$('heroDesc')];
  copy.forEach((el,i)=>slideAnimate(el,[{opacity:0,translate:`${direction*25}px 0px`},{opacity:1,translate:'0px 0px'}],duration*.76,i*duration*.065));
  movement.onfinish=()=>{
    clearSlideVisuals();
    while(pendingSlides.length && !railBusy){const next=pendingSlides.shift();startSlide(next.index,next.direction,pendingSlides.length?340:460);}
    scheduleAutoplay();
  };
}
function startSlide(index,direction,duration=620) {
  if(index===currentIndex)return;
  const oldIndex=currentIndex;
  const steps=direction>0?wrapIndex(index-oldIndex):wrapIndex(oldIndex-index);
  currentIndex=index;renderSlider(direction,oldIndex,steps,duration);
}
function goToSlide(index,direction) {
  clearAutoplayTimer();
  if(railBusy){pendingSlides.push({index,direction});return;}
  startSlide(index,direction);
  scheduleAutoplay();
}
function stepSlide(n) {
  const base=pendingSlides.length?pendingSlides[pendingSlides.length-1].index:currentIndex;
  goToSlide(wrapIndex(base+n),Math.sign(n));
}
// V8: a single timeout, restarted only after the rail is idle.
const autoplayDelay = 5000;
const heroCarousel = $('heroSlider'), autoplayButton = $('autoplayBtn');
let autoplayEnabled = !slideMotion.matches, autoplayTimer = null, carouselHovered = false;
function clearAutoplayTimer() {
  if(autoplayTimer !== null) clearTimeout(autoplayTimer);
  autoplayTimer = null;
}
function autoplayAllowed() {
  const focused = document.activeElement;
  const keyboardFocus = focused && focused !== autoplayButton && heroCarousel.contains(focused) && focused.matches(':focus-visible');
  return autoplayEnabled && !carouselHovered && !keyboardFocus && !document.hidden &&
    $('view-home').classList.contains('active-view') && !modal.classList.contains('open') &&
    !$('navLinks').classList.contains('open') && !railBusy && !pendingSlides.length;
}
function scheduleAutoplay() {
  clearAutoplayTimer();
  // Announce manual changes when rotation is paused, not every automatic slide.
  $('slideNumber').setAttribute('aria-live', autoplayEnabled && !carouselHovered ? 'off' : 'polite');
  if(!autoplayAllowed()) return;
  autoplayTimer = setTimeout(() => {
    autoplayTimer = null;
    if(autoplayAllowed()) stepSlide(1);
  }, autoplayDelay);
}
function updateAutoplayButton() {
  const label = autoplayEnabled ? 'Pause autoplay' : 'Play autoplay';
  autoplayButton.dataset.paused = String(!autoplayEnabled);
  autoplayButton.setAttribute('aria-label',label);
  autoplayButton.title = label;
  scheduleAutoplay();
}
autoplayButton.addEventListener('click',()=>{autoplayEnabled=!autoplayEnabled;updateAutoplayButton();});
heroCarousel.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){carouselHovered=true;scheduleAutoplay();}});
heroCarousel.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){carouselHovered=false;scheduleAutoplay();}});
heroCarousel.addEventListener('focusin',scheduleAutoplay);
heroCarousel.addEventListener('focusout',()=>queueMicrotask(scheduleAutoplay));
document.addEventListener('visibilitychange',scheduleAutoplay);
slideMotion.addEventListener?.('change',e=>{
  if(e.matches){autoplayEnabled=false;const target=pendingSlides.at(-1);stopSlideAnimations();if(target)startSlide(target.index,target.direction);}
  updateAutoplayButton();
});
let lastHeroWidth=0;
const heroObserver=typeof ResizeObserver==='function'?new ResizeObserver(()=>{
  const width=$('heroDetails').getBoundingClientRect().width;
  if(width && Math.abs(width-lastHeroWidth)>.5){lastHeroWidth=width;stopSlideAnimations();stabilizeHeroDetails();}
}):null;
heroObserver?.observe($('heroDetails'));
document.fonts?.ready.then(stabilizeHeroDetails);
document.fonts?.addEventListener('loadingdone',stabilizeHeroDetails);
window.addEventListener('resize',stabilizeHeroDetails);
$('nextBtn').addEventListener('click',()=>stepSlide(1));
$('prevBtn').addEventListener('click',()=>stepSlide(-1));
$('bookmarkBtn').addEventListener('click',()=>toggleSaved(destinations[currentIndex]));
function openModal(d) {
  previousFocus=document.activeElement;
  const img=$('modalImg');img.alt=`Illustrative photo for ${d.title2}`;photo(img,d.image);
  $('modalRegion').textContent=d.region;
  $('modalTitle').textContent=`${d.title1} ${d.title2}`;
  $('modalDesc').textContent=d.desc;
  $('modalBestTime').textContent=d.bestTime;
  $('modalHighlights').textContent=d.highlights;
  $('modalBookBtn').onclick=()=>{closeModal(false);$('cDest').value=`${d.title1} ${d.title2}`;navigateTo('contact');};
  modal.classList.add('open');
  $('mainContent').inert=true;$('navbar').inert=true;
  document.body.classList.add('modal-open');$('closeModalBtn').focus();scheduleAutoplay();
}
function closeModal(restore=true) {
  if(!modal.classList.contains('open')) return;
  modal.classList.remove('open'); $('mainContent').inert=false;$('navbar').inert=false;
  document.body.classList.remove('modal-open');
  if(restore && previousFocus?.isConnected) previousFocus.focus();
  scheduleAutoplay();
}
$('discoverBtn').addEventListener('click',()=>openModal(destinations[currentIndex]));
$('closeModalBtn').addEventListener('click',()=>closeModal());
modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});
document.addEventListener('keydown',e=>{
  if(modal.classList.contains('open')) {
    if(e.key==='Escape'){e.preventDefault();closeModal();}
    if(e.key==='Tab') {
      const first=$('closeModalBtn'), last=$('modalBookBtn');
      if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus();}
    }
    return;
  }
  if(e.key==='Escape' && $('navLinks').classList.contains('open')) {setMenu(false);$('menuToggle').focus();return;}
  if(! $('view-home').classList.contains('active-view') || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.altKey || e.ctrlKey || e.metaKey) return;
  if(e.key==='ArrowRight'){e.preventDefault();stepSlide(1);}
  if(e.key==='ArrowLeft'){e.preventDefault();stepSlide(-1);}
});
function setMenu(open) {$('navLinks').classList.toggle('open',open);$('menuToggle').setAttribute('aria-expanded',String(open));scheduleAutoplay();}
function renderRoute(route, focus=false) {
  route=routes.includes(route)?route:'home';closeModal(false);
  const targetView=$(`view-${route}`);
  const changed=!targetView.classList.contains('active-view');
  all('.page-view').forEach(v=>v.classList.toggle('active-view',v===targetView));
  if(changed) { if(route!=='home')carouselHovered=false; stopSlideAnimations(); if(route==='home') stabilizeHeroDetails(); animateCards(targetView); }
  all('.nav-link').forEach(a=>{const active=a.dataset.route===route;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  setMenu(false);window.scrollTo(0,0);
  document.title=route==='home'?'DISCOVER PH — Philippine Tourism':`${route[0].toUpperCase()+route.slice(1)} | DISCOVER PH`;
  if(focus){const heading=$(`view-${route}`).querySelector('h1,h2');heading.tabIndex=-1;heading.focus({preventScroll:true});}
  scheduleAutoplay();
}
function navigateTo(route) {
  if(!routes.includes(route))return;
  if(location.hash!==`#${route}`) history.pushState(null,'',`#${route}`);
  renderRoute(route,true);
}
function routeFromHash(){renderRoute(location.hash.slice(1));}
window.addEventListener('hashchange',routeFromHash);
window.addEventListener('popstate',routeFromHash);
all('[data-route]').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();navigateTo(a.dataset.route);}));
$('skipLink').addEventListener('click',e=>{e.preventDefault();const h=document.querySelector('.active-view h1,.active-view h2');h.tabIndex=-1;h.focus();});
$('menuToggle').addEventListener('click',()=>setMenu(!$('navLinks').classList.contains('open')));
function renderDestinations(animate=true) {
  const q=$('destSearch').value.trim().toLowerCase();
  const filtered=destinations.filter(d=>(activeFilter==='All'||d.group===activeFilter||(activeFilter==='Saved'&&saved.has(d.title2)))&&`${d.title1} ${d.title2} ${d.region} ${d.desc} ${d.highlights}`.toLowerCase().includes(q));
  $('resultCount').textContent=`${filtered.length} destination${filtered.length===1?'':'s'} found`;
  const grid=$('destinationsGrid');grid.replaceChildren();
  if(!filtered.length){const p=document.createElement('p');p.className='empty-state';p.textContent=activeFilter==='Saved'?'No matching saved destinations. Save a destination to build your shortlist.':'No destinations match your search. Try another keyword or island group.';grid.append(p);return;}
  filtered.forEach(d=>{
    const tags=["Island hopping","Surf & lagoon","Beach escape","Scenic heritage","Nature & wildlife","Waterfall adventure"];
    const card=document.createElement('article');card.className='card-item glass-panel';
    card.innerHTML=`<div class="card-media"><img loading="lazy" alt="Illustrative photo for ${d.title2}"><span class="media-label">${d.group}</span><span class="media-number">0${destinations.indexOf(d)+1}</span></div><div class="card-body"><span class="experience-tag">${tags[destinations.indexOf(d)]}</span><span class="eyebrow">${d.group}</span><h3>${d.title1} ${d.title2}</h3><p>${d.desc}</p><p class="season">Suggested season: ${d.bestTime}</p><div class="card-footer"><button type="button" class="btn-primary">Details</button><button type="button" class="btn-secondary save-card" aria-pressed="${saved.has(d.title2)}">${saved.has(d.title2)?'✓ Saved':'☆ Save'}</button></div></div>`;
    photo(card.querySelector('img'),d.image);
    card.querySelector('.btn-primary').addEventListener('click',()=>openModal(d));
    card.querySelector('.save-card').addEventListener('click',()=>{toggleSaved(d);const btn=Array.from(grid.querySelectorAll('.card-item')).find(c=>c.querySelector('h3').textContent===`${d.title1} ${d.title2}`)?.querySelector('.save-card');(btn||document.querySelector('.pill.active')).focus();});
    grid.append(card);
  });
  if(animate) animateCards(grid);
}
all('.pill').forEach(p=>p.addEventListener('click',()=>{all('.pill').forEach(x=>{x.classList.toggle('active',x===p);x.setAttribute('aria-pressed',String(x===p));});activeFilter=p.dataset.filter;renderDestinations();}));
$('destSearch').addEventListener('input',renderDestinations);
packages.forEach((p,i)=>{
  const card=document.createElement('article');card.className='card-item glass-panel';
  card.dataset.trip=["coast","adventure","coast","culture","culture","adventure"][i];
  card.innerHTML=`<div class="card-media"><img loading="lazy" alt="Illustrative travel photo"><span class="media-label">${p.duration}</span><span class="media-number">0${i+1}</span></div><div class="card-body"><span class="eyebrow">${p.duration} · sample itinerary</span><h3>${p.name}</h3><p>${p.desc}</p><div class="card-footer"><span class="price-tag">${p.price} / pax <small>sample</small></span><button type="button" class="btn-primary">Plan trip</button></div></div>`;
  photo(card.querySelector('img'),p.image);card.querySelector('button').addEventListener('click',()=>{$('cDest').value=p.name;navigateTo('contact');});$('packagesGrid').append(card);
});
async function copyPromo(code) {
  $('cPromo').value=code;
  try {if(!navigator.clipboard?.writeText)throw Error('Unavailable');await navigator.clipboard.writeText(code);showToast(`Copied ${code} and applied to draft.`);}
  catch {showToast(`${code} applied to draft. Clipboard unavailable; copy manually.`);}
}
offers.forEach((o,i)=>{
  const card=document.createElement('article');card.className='card-item glass-panel';
  card.style.setProperty("--offer-accent",["#77e0c7","#ffd087","#ffad9c"][i]);
  card.innerHTML=`<div class="offer-art"><span>DISCOVER PH / SAMPLE DEAL</span><strong>${["20%","15%","₱2,000"][i]}</strong><small>OFF · ILLUSTRATIVE</small><i aria-hidden="true">✦</i></div><div class="card-body"><span class="eyebrow">Demo promotion · not redeemable</span><h3>${o.title}</h3><p>${o.desc}</p><div class="card-footer"><button type="button" class="promo-code">${o.code} · Copy</button><button type="button" class="btn-secondary">Use in draft</button></div></div>`;
  card.querySelector('.promo-code').addEventListener('click',()=>copyPromo(o.code));
  card.querySelector('.btn-secondary').addEventListener('click',()=>{$('cPromo').value=o.code;navigateTo('contact');});$('offersGrid').append(card);
});
const tripFilters=all('.trip-filter');
function filterTrips(kind){let count=0;all('#packagesGrid .card-item').forEach(card=>{const show=kind==='all'||card.dataset.trip===kind;card.hidden=!show;if(show)count++;});tripFilters.forEach(btn=>{const active=btn.dataset.trip===kind;btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',String(active));});$('tripCount').textContent=`${count} sample ${count===1?'itinerary':'itineraries'}`;animateCards($('packagesGrid'));}
tripFilters.forEach(btn=>btn.addEventListener('click',()=>filterTrips(btn.dataset.trip)));filterTrips('all');
function updateRoutePreview(){ $('routeOrigin').textContent=$('flightFrom').value;$('routeDestination').textContent=$('flightTo').value;$('routeTravelers').textContent=$('flightPax').value||'—';const date=$('flightDate').value;$('routeDate').textContent=date?new Date(date+'T12:00:00').toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric'}):'—';$('routeBudget').textContent='—';}
function localToday() {const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
$('flightDate').min=localToday();$('flightDate').value=localToday();updateRoutePreview();
const sampleFares={PPS:3200,IAO:4100,MPH:2900,BSO:7500,TAG:3000,CEB:2600};
$('flightForm').addEventListener('input',()=>{updateRoutePreview();$('flightResult').textContent='';$('flightTo').setCustomValidity('');$('flightDate').min=localToday();});
$('flightForm').addEventListener('submit',e=>{
  e.preventDefault();
  const from=$('flightFrom').value,to=$('flightTo').value,pax=Number($('flightPax').value),date=$('flightDate').value;
  if(from===to){$('flightTo').setCustomValidity('Choose a different destination.');$('flightTo').reportValidity();return;}
  if(!Number.isInteger(pax)||pax<1||pax>10||!date||date<localToday()){$('flightResult').textContent='Choose a valid departure date and 1–10 passengers.';return;}
  const fare=sampleFares[to];if(!fare)return;$('routeBudget').textContent=formatMoney(fare*pax);
  $('flightResult').textContent=`Sample round-trip budget: ${formatMoney(fare*pax)} (${formatMoney(fare)} per person × ${pax}). Requested route: ${from} ↔ ${to}, departing ${date}. Origin and date are planning inputs only; this flat sample rate does not verify schedules, direct routes, return dates, taxes or availability.`;
});
$('contactForm').addEventListener('submit',e=>{
  e.preventDefault();
  if(!$('cName').value.trim()){$('cName').setCustomValidity('Enter your name.');$('cName').reportValidity();return;}
  const draft=['DISCOVER PH — Travel inquiry draft','Not sent; demo only.',`Name: ${$('cName').value.trim()}`,`Email: ${$('cEmail').value.trim()}`,`Destination/package: ${$('cDest').value.trim()}`,`Sample promo code: ${$('cPromo').value.trim()}`,`Travel notes: ${$('cMsg').value.trim()}`].join('\n');
  const url=URL.createObjectURL(new Blob([draft],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='discover-ph-inquiry.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  $('contactResult').textContent='Draft download requested. Nothing has been sent. Your form remains available for editing.';showToast('Inquiry draft prepared — not sent.');
});
$('cName').addEventListener('input',()=> $('cName').setCustomValidity(''));
['destinations','holidays','flights','offers','contact'].forEach((route,i)=>{const art=document.querySelector(`#view-${route} .editorial-art`);const url=destinations[[0,5,1,2,3][i]].image;const img=new Image();img.onload=()=>art.style.setProperty('--page-photo',`url("${url}")`);img.src=url;});
renderSlider();renderDestinations();routeFromHash();stabilizeHeroDetails();lastHeroWidth=$('heroDetails').getBoundingClientRect().width;updateAutoplayButton();
