/* Casa Magnolias V23: bilingual presentation. All photo captions and assets live in gallery-data.js. */
(()=>{
'use strict';
const data=window.CASA_DATA;
if(!data) { console.error('Missing photo catalog'); return; }
const $=id=>document.getElementById(id);
const translations={
 en:{
  navHome:'Home',navJourney:'Our Journey',navWalkthroughs:'Walkthroughs',navGallery:'Gallery',navVision:'Architectural Vision',
  heroEyebrow:'SAN MIGUEL DE ALLENDE · MÉXICO',heroTitle:'A house becomes <em>our home.</em>',heroDesc:'From the first foundations to the finishing touches, follow our journey building Casa Magnolias.',heroCta:'See the latest progress',
  latestEyebrow:'THE HOUSE TODAY',latestTitle:'Latest progress',latestDesc:'Fresh from the construction site: new cabinetry, bathrooms, and upper-level finishes.',latestLink:'Explore the newest photos',latestVideoLink:'Watch the latest walkthrough',
  storyEyebrow:'OUR NEXT CHAPTER',storyTitle:'A new home, a new chapter.',storyBody:'We’re Hank and Paty. After months of planning, we’re watching our home in San Miguel de Allende take shape. This journal is for friends and family to follow along.',
  journeyEyebrow:'FROM THE GROUND UP',journeyTitle:'Our journey',journeyDesc:'A simple history of the build, from the first concrete pour to rooms coming together.',
  walkthroughEyebrow:'COUNTDOWN TO HANDOVER',walkthroughTitle:'Daily walkthroughs',walkthroughIntro:'Follow the work day by day as we approach our planned December 17 handover. Newest video first.',walkthroughEpisodeEyebrow:'THE LATEST WALKTHROUGH',walkthroughEpisodesTitle:'All walkthroughs',walkthroughHelp:'Select any date to watch that day’s walkthrough. Videos play only when you press play.',walkthroughCount:n=>`${n} ${n===1?'episode':'episodes'}`,ariaDailyWalkthrough:'Casa Magnolias daily walkthrough',ariaWalkthroughEpisodes:'Walkthrough episodes',
  montageEyebrow:'IN MOTION',montageTitle:'The construction montage',montageDesc:'A short look at how our home has taken shape, accompanied by Mexican guitar music.',videoFallback:'Your browser does not support video playback.',
  galleryEyebrow:'THE PHOTO JOURNAL',galleryTitle:'Construction gallery',galleryDesc:'Every stage in one place. Filter by part of the build and open a photograph to browse.',
  visionEyebrow:'THE ORIGINAL IDEA',visionTitle:'Architectural vision',visionDesc:'The Diamante model renderings and architectural plans that inspired our Casa Magnolias project.',renderingsTitle:'Model renderings',plansTitle:'Floor plans',plansNote:'Architectural drawings from the original project. Click to enlarge.',
  closingEyebrow:'MORE TO COME',closingTitle:'The best part is still ahead.',closingDesc:"Thanks for following along. We'll share new updates as the house progresses.",backTop:'Back to top',footerNote:'A home construction journal for friends and family',loadMore:'Show more photos',
  filterAll:'All photos',filterRecent:'Latest',filterStructure:'Structure & cistern',filterExterior:'Exterior',filterInterior:'Interior',filterUpper:'Upper level',filterVisit:'Site visits',
  results:n=>`${n} ${n===1?'photo':'photos'}`,viewPhotos:'View photos',previous:'Previous',next:'Next',close:'Close',galleryOf:'of',
  ariaGallery:'Photo category filters',ariaNav:'Primary navigation',ariaCarousel:'Architectural renderings',ariaVideo:'Casa Magnolias construction montage',
  skip:'Skip to content',menu:'Open menu',
 },
 es:{
  navHome:'Inicio',navJourney:'Nuestra historia',navWalkthroughs:'Recorridos diarios',navGallery:'Galería',navVision:'Proyecto arquitectónico',
  heroEyebrow:'SAN MIGUEL DE ALLENDE · MÉXICO',heroTitle:'Una casa se convierte en <em>nuestro hogar.</em>',heroDesc:'Desde los primeros cimientos hasta los últimos detalles, acompáñanos en la construcción de Casa Magnolias.',heroCta:'Ver los avances recientes',
  latestEyebrow:'LA CASA HOY',latestTitle:'Últimos avances',latestDesc:'Novedades de la obra: carpintería, baños y acabados de planta alta.',latestLink:'Ver las fotos más recientes',latestVideoLink:'Ver el recorrido más reciente',
  storyEyebrow:'UNA NUEVA ETAPA',storyTitle:'Un nuevo hogar, una nueva etapa.',storyBody:'Somos Hank y Paty. Después de meses de planeación, vemos cómo toma forma nuestra casa en San Miguel de Allende. Compartimos este diario con familiares y amigos.',
  journeyEyebrow:'DESDE LOS CIMIENTOS',journeyTitle:'Nuestra historia',journeyDesc:'Un recorrido por la obra, desde el primer colado de concreto hasta los acabados interiores.',
  walkthroughEyebrow:'RUMBO A LA ENTREGA',walkthroughTitle:'Recorridos diarios',walkthroughIntro:'Sigue los avances día a día mientras se acerca la entrega prevista para el 17 de diciembre. El video más reciente aparece primero.',walkthroughEpisodeEyebrow:'EL RECORRIDO MÁS RECIENTE',walkthroughEpisodesTitle:'Todos los recorridos',walkthroughHelp:'Selecciona una fecha para ver el recorrido de ese día. Los videos se reproducen solamente cuando presionas reproducir.',walkthroughCount:n=>`${n} ${n===1?'video':'videos'}`,ariaDailyWalkthrough:'Recorrido diario de Casa Magnolias',ariaWalkthroughEpisodes:'Recorridos disponibles',
  montageEyebrow:'LA OBRA EN MOVIMIENTO',montageTitle:'Video del avance de obra',montageDesc:'Un recorrido breve por los avances de nuestra casa, acompañado de guitarra mexicana.',videoFallback:'Tu navegador no admite la reproducción de video.',
  galleryEyebrow:'DIARIO FOTOGRÁFICO',galleryTitle:'Galería de construcción',galleryDesc:'Todas las etapas en un solo lugar. Filtra por tipo de trabajo y abre cualquier fotografía para recorrer la galería.',
  visionEyebrow:'LA IDEA ORIGINAL',visionTitle:'Proyecto arquitectónico',visionDesc:'Los renders del modelo Diamante y los planos arquitectónicos que dieron origen a Casa Magnolias.',renderingsTitle:'Renders del modelo',plansTitle:'Planos arquitectónicos',plansNote:'Planos del proyecto original. Haz clic para ampliarlos.',
  closingEyebrow:'CONTINUARÁ',closingTitle:'Lo mejor todavía está por venir.',closingDesc:'Gracias por acompañarnos. Compartiremos nuevos avances conforme continúe la obra.',backTop:'Volver al inicio',footerNote:'Diario de construcción para familiares y amigos',loadMore:'Mostrar más fotos',
  filterAll:'Todas',filterRecent:'Recientes',filterStructure:'Estructura y cisterna',filterExterior:'Exterior',filterInterior:'Interior',filterUpper:'Planta alta',filterVisit:'Visitas de obra',
  results:n=>`${n} ${n===1?'foto':'fotos'}`,viewPhotos:'Ver fotos',previous:'Anterior',next:'Siguiente',close:'Cerrar',galleryOf:'de',
  ariaGallery:'Filtros de categorías de fotos',ariaNav:'Navegación principal',ariaCarousel:'Renders arquitectónicos',ariaVideo:'Video de construcción de Casa Magnolias',
  skip:'Saltar al contenido',menu:'Abrir menú',
 }};
const filters=[['all','filterAll'],['recent','filterRecent'],['structure','filterStructure'],['exterior','filterExterior'],['interior','filterInterior'],['upper','filterUpper'],['visit','filterVisit']];
const sorted=data.photos.slice().sort((a,b)=>(b.sort||0)-(a.sort||0));
let locale='en';
try { locale=localStorage.getItem('casa-magnolias-language')==='es'?'es':'en'; } catch(_){}
let activeWalkthroughId=null;
let filter='all', visibleCount=16, heroIndex=0, lightboxItems=[], lightboxIndex=0, lightboxSource=null, lastFocus=null;
const t=key=>translations[locale][key];
const caption=p=>p[locale]||p.en;
const descDate=p=>p[locale==='es'?'date_es':'date_en']||'';
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
function matches(p){return filter==='all'||(filter==='recent'?p.recent:(p.tags||[]).includes(filter));}
function currentGallery(){return sorted.filter(matches);}
function updateStatic(){
 document.documentElement.lang=locale;
 document.title=locale==='es'?'Casa Magnolias | Nuestro hogar en San Miguel de Allende':'Casa Magnolias | Our Home in San Miguel de Allende';
 document.querySelectorAll('[data-t]').forEach(el=>{
  const key=el.dataset.t;if(translations[locale][key]===undefined)return;
  if(key==='heroTitle')el.innerHTML=t(key); else el.textContent=t(key);
 });
 document.querySelector('.skip-link').textContent=t('skip');
 document.querySelectorAll('[data-lang]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.lang===locale)));
 $('primaryNav').setAttribute('aria-label',t('ariaNav'));$('heroSlides').setAttribute('aria-label',t('ariaCarousel'));
 $('filters').setAttribute('aria-label',t('ariaGallery'));document.querySelector('.montage-panel video').setAttribute('aria-label',t('ariaVideo'));$('dailyWalkthrough').setAttribute('aria-label',t('ariaDailyWalkthrough'));$('walkthroughEpisodes').setAttribute('aria-label',t('ariaWalkthroughEpisodes'));
 $('menuToggle').setAttribute('aria-label',t('menu'));
 [['heroPrev','previous'],['heroNext','next'],['lightboxClose','close'],['lightboxPrev','previous'],['lightboxNext','next']].forEach(([id,key])=>$(id).setAttribute('aria-label',t(key)));
}
function renderHero(){
 $('heroSlides').replaceChildren();
 data.slides.forEach((s,i)=>{
  const card=make('div','hero-slide'+(i===heroIndex?' active':''));
  const img=new Image();img.src=s.src;img.alt=caption(s);img.loading=i===0?'eager':'lazy';img.decoding='async';
  card.append(img,make('span','hero-caption',caption(s)));
  $('heroSlides').append(card);
 });
 $('heroPosition').textContent=`${heroIndex+1} / ${data.slides.length}`;
}
function changeHero(next){heroIndex=(next+data.slides.length)%data.slides.length;renderHero();}
function renderLatest(){
 $('latestCards').replaceChildren();
 data.latest.forEach(id=>{
  const item=data.photos.find(p=>p.id===id);if(!item)return;
  const card=make('button','latest-card');card.type='button';
  const frame=make('div','latest-image');const img=new Image();img.src=item.src;img.alt=caption(item);img.loading='lazy';frame.append(img);
  const info=make('div','latest-info');info.append(make('span','latest-tag',descDate(item)),make('h3','',caption(item)));
  card.append(frame,info);card.addEventListener('click',()=>openLightbox(item,sorted));$('latestCards').append(card);
 });
}
function renderJourney(){
 $('journeyTimeline').replaceChildren();
 data.journey.forEach(event=>{
  const row=make('div','journey-item');const dot=make('span','journey-dot');dot.setAttribute('aria-hidden','true');
  const copy=make('div','journey-copy');
  copy.append(make('div','journey-date',event[locale==='es'?'label_es':'label_en']),make('h3','',event[locale==='es'?'title_es':'title_en']),make('p','',event[locale==='es'?'desc_es':'desc_en']));
  const button=make('button','journey-view',`${t('viewPhotos')} →`);button.type='button';
  button.addEventListener('click',()=>{filter=event.filter;visibleCount=16;renderFilters();renderGallery();$('gallery').scrollIntoView({behavior:'smooth'});});
  copy.append(button);
  const img=new Image();img.src=event.image;img.alt='';img.className='journey-preview';img.loading='lazy';
  row.append(dot,copy,img);$('journeyTimeline').append(row);
 });
}
function renderWalkthroughs(){
 const episodes=(data.walkthroughs||[]).slice().sort((a,b)=>b.date.localeCompare(a.date));
 const list=$('walkthroughEpisodes'); if(!list)return;
 list.replaceChildren();
 $('walkthroughCount').textContent=t('walkthroughCount')(episodes.length);
 if(!episodes.length){$('walkthroughDate').textContent='';$('walkthroughEpisodeTitle').textContent='';$('walkthroughEpisodeDesc').textContent='';$('walkthroughDuration').textContent='';return;}
 if(!activeWalkthroughId||!episodes.some(e=>e.id===activeWalkthroughId))activeWalkthroughId=episodes[0].id;
 const current=episodes.find(e=>e.id===activeWalkthroughId);
 $('walkthroughDate').textContent=current[locale==='es'?'date_es':'date_en'];
 $('walkthroughEpisodeTitle').textContent=current[locale==='es'?'title_es':'title_en'];
 $('walkthroughEpisodeDesc').textContent=current[locale==='es'?'desc_es':'desc_en'];
 $('walkthroughDuration').textContent=current.duration;
 const video=$('dailyWalkthrough');
 if(video.getAttribute('src')!==current.src){
   video.pause();video.src=current.src;video.poster=current.poster;video.load();
 }
 episodes.forEach(ep=>{
  const selected=ep.id===activeWalkthroughId;
  const btn=make('button','episode-button'+(selected?' active':''));btn.type='button';btn.setAttribute('aria-pressed',String(selected));
  const thumb=new Image();thumb.src=ep.poster;thumb.alt='';thumb.loading='lazy';thumb.decoding='async';
  const words=make('span','episode-words');words.append(make('strong','',ep[locale==='es'?'date_es':'date_en']),make('small','',ep[locale==='es'?'title_es':'title_en']));
  btn.append(thumb,words,make('span','episode-duration',ep.duration));
  btn.addEventListener('click',()=>{
    if(activeWalkthroughId===ep.id)return;
    activeWalkthroughId=ep.id;renderWalkthroughs();
    $('dailyWalkthrough').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
  });
  list.append(btn);
 });
}
function renderFilters(){
 $('filters').replaceChildren();
 filters.forEach(([key,label])=>{
  const b=make('button','filter-button'+(key===filter?' active':''),t(label));b.type='button';b.setAttribute('aria-pressed',String(key===filter));
  b.addEventListener('click',()=>{filter=key;visibleCount=16;renderFilters();renderGallery();});$('filters').append(b);
 });
}
function renderGallery(){
 const items=currentGallery();$('galleryCount').textContent=t('results')(items.length);
 $('photoGrid').replaceChildren();
 items.slice(0,visibleCount).forEach(item=>{
  const card=make('button','photo-card');card.type='button';card.setAttribute('aria-label',caption(item));
  const frame=make('div','photo-frame');const img=new Image();img.src=item.src;img.alt=caption(item);img.loading='lazy';img.decoding='async';frame.append(img);
  const info=make('div','photo-info');info.append(make('div','photo-title',caption(item)),make('div','photo-date',descDate(item)));
  card.append(frame,info);card.addEventListener('click',()=>openLightbox(item,items));$('photoGrid').append(card);
 });
 $('loadMore').hidden=items.length<=visibleCount;
}
function renderVision(){
 $('renderingGrid').replaceChildren();$('plansGrid').replaceChildren();
 [[data.slides,$('renderingGrid')],[data.plans,$('plansGrid')]].forEach(([list,target])=>{
  list.forEach(item=>{
   const card=make('button','vision-card'+(target.id==='plansGrid'?' plan-card':''));card.type='button';
   const img=new Image();img.src=item.src;img.alt=caption(item);img.loading='lazy';img.decoding='async';
   card.append(img,make('span','',caption(item)));card.addEventListener('click',()=>openLightbox(item,list));target.append(card);
  });
 });
}
function openLightbox(item,list){
 lastFocus=document.activeElement;lightboxItems=list;lightboxIndex=Math.max(0,list.findIndex(p=>p.id===item.id));
 $('lightbox').hidden=false;document.body.style.overflow='hidden';renderLightbox();$('lightboxClose').focus();
}
function renderLightbox(){
 if($('lightbox').hidden||!lightboxItems.length)return;
 const item=lightboxItems[lightboxIndex];$('lightboxImage').src=item.src;$('lightboxImage').alt=caption(item);$('lightboxCaption').textContent=caption(item);
 $('lightboxPosition').textContent=`${lightboxIndex+1} ${t('galleryOf')} ${lightboxItems.length}`;
}
function advanceLightbox(n){if(!lightboxItems.length)return;lightboxIndex=(lightboxIndex+n+lightboxItems.length)%lightboxItems.length;renderLightbox();}
function closeLightbox(){if($('lightbox').hidden)return;$('lightbox').hidden=true;document.body.style.overflow='';$('lightboxImage').removeAttribute('src');if(lastFocus&&lastFocus.focus)lastFocus.focus();}
function renderAll(){updateStatic();renderHero();renderLatest();renderJourney();renderWalkthroughs();renderFilters();renderGallery();renderVision();renderLightbox();}
function setLanguage(value){locale=value;try{localStorage.setItem('casa-magnolias-language',locale);}catch(_){}renderAll();}
function bind(){
 document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
 $('menuToggle').addEventListener('click',()=>{const nav=$('primaryNav');const open=nav.classList.toggle('open');$('menuToggle').setAttribute('aria-expanded',String(open));});
 document.querySelectorAll('#primaryNav a').forEach(a=>a.addEventListener('click',()=>{$('primaryNav').classList.remove('open');$('menuToggle').setAttribute('aria-expanded','false');}));
 $('heroPrev').addEventListener('click',()=>changeHero(heroIndex-1));$('heroNext').addEventListener('click',()=>changeHero(heroIndex+1));
 $('loadMore').addEventListener('click',()=>{visibleCount+=16;renderGallery();});
 $('browseLatest').addEventListener('click',()=>{filter='recent';visibleCount=16;renderFilters();renderGallery();});
 $('lightboxClose').addEventListener('click',closeLightbox);$('lightboxPrev').addEventListener('click',()=>advanceLightbox(-1));$('lightboxNext').addEventListener('click',()=>advanceLightbox(1));
 $('lightbox').addEventListener('click',event=>{if(event.target===$('lightbox'))closeLightbox();});
 window.addEventListener('keydown',event=>{if($('lightbox').hidden)return;if(event.key==='Escape')closeLightbox();if(event.key==='ArrowLeft')advanceLightbox(-1);if(event.key==='ArrowRight')advanceLightbox(1);});
 let touchX=null;$('lightbox').addEventListener('touchstart',e=>{touchX=e.touches[0]?.clientX??null;},{passive:true});
 $('lightbox').addEventListener('touchend',e=>{if(touchX===null)return;let end=e.changedTouches[0]?.clientX??touchX;if(Math.abs(end-touchX)>50)advanceLightbox(end<touchX?1:-1);touchX=null;},{passive:true});
 if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  let pause=false;$('heroSlides').addEventListener('mouseenter',()=>pause=true);$('heroSlides').addEventListener('mouseleave',()=>pause=false);
  window.setInterval(()=>{if(!pause && $('lightbox').hidden && !document.hidden)changeHero(heroIndex+1);},6500);
 }
}
bind();renderAll();
})();
