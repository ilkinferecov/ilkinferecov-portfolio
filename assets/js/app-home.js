const buttons=[...document.querySelectorAll('nav a')],views=[...document.querySelectorAll('.view')];
let cardObserver=null;
function animateSection(view){
  if(view.id==='about')return;
  const title=view.querySelector('.section-title');
  if(title){title.classList.remove('section-heading-enter');title.style.animationDelay='';void title.offsetWidth;title.style.animationDelay='.08s';title.classList.add('section-heading-enter');}
  const introItems=[...view.querySelectorAll('.kicker,.skills-intro,.projects-intro,.section-copy,.cert-intro')];
  introItems.forEach((el,i)=>{el.classList.remove('section-rise');el.style.animationDelay='';void el.offsetWidth;el.style.animationDelay=(.18+i*.08)+'s';el.classList.add('section-rise');});
  if(cardObserver)cardObserver.disconnect();
  const cards=[...view.querySelectorAll('.skill-card,.project-card,.cert-card')];
  cards.forEach((card,i)=>{card.classList.remove('is-visible');card.classList.add('scroll-reveal');card.style.transitionDelay='0s';});
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){cards.forEach(card=>card.classList.add('is-visible'));return;}
  cardObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');cardObserver.unobserve(entry.target);}});},{threshold:.08,rootMargin:'0px 0px -6% 0px'});
  cards.forEach(card=>cardObserver.observe(card));
}
const seoContent={
 about:{az:{title:'Haqqımda | İlkin Fərəcov – Pentest və Red Team',description:'İlkin Fərəcov haqqında: kibertəhlükəsizlik, penetrasiya testləri, Red Team və Active Directory təcrübəsi.'},en:{title:'About | Ilkin Farajov – Pentest & Red Team',description:'Ilkin Farajov\u0027s cybersecurity profile, with practical experience in penetration testing, Red Team and Active Directory security.'}},
 skills:{az:{title:'Bacarıqlar | İlkin Fərəcov',description:'İlkin Fərəcovun şəbəkə və Linux pentest, veb tətbiq təhlükəsizliyi, Active Directory enumeration və privilege escalation üzrə texniki bacarıqları.'},en:{title:'Skills | Ilkin Farajov',description:'Penetration testing skills in network and Linux security, web application testing, Active Directory enumeration, and privilege escalation by Ilkin Farajov.'}},
 projects:{az:{title:'Layihələr | İlkin Fərəcov',description:'İlkin Fərəcovun Red Team, server və veb tətbiq penetrasiya testləri, Active Directory laboratoriyası və kibertəhlükəsizlik araşdırmaları üzrə praktiki layihələri.'},en:{title:'Projects | Ilkin Farajov',description:'Hands-on cybersecurity projects by Ilkin Farajov: Red Team exercises, server and web application penetration testing, Active Directory labs, and security research.'}},
 cve:{az:{title:'CVE-lər və Zəiflik Araşdırmaları | İlkin Fərəcov',description:'CVE və zəiflik araşdırmaları haqqında məlumat, CVE/CVSS anlayışları və məsuliyyətli açıqlama yanaşması.'},en:{title:'CVEs & Vulnerability Research | Ilkin Farajov',description:'Information on CVEs, vulnerability research, CVE/CVSS concepts, and responsible disclosure practices.'}},
 bounty:{az:{title:'Bug Bounty və Hall of Fame | İlkin Fərəcov',description:'İlkin Fərəcovun USGS, SEC, ABMC və NASA zəiflik açıqlama proqramlarının Hall of Fame siyahılarındakı yeri və bug bounty araşdırmaları.'},en:{title:'Bug Bounty & Hall of Fame | Ilkin Farajov',description:'Ilkin Farajov in the Hall of Fame lists of the USGS, SEC, ABMC, and NASA vulnerability disclosure programs, plus ongoing bug bounty research.'}},
 certs:{az:{title:'Sertifikatlar | İlkin Fərəcov',description:'İlkin Fərəcovun CRTA, AD-RTS, Web-RTA və Coursera kibertəhlükəsizlik, Red Team və penetrasiya testləri üzrə sertifikatları və təlimləri.'},en:{title:'Certifications | Ilkin Farajov',description:'Ilkin Farajov\u0027s CRTA, AD-RTS, Web-RTA, and Coursera training credentials in cybersecurity, Red Team, and penetration testing.'}}
};
function updatePageTitle(){
 const activeView=document.querySelector('.view.active');
 const view=activeView?.id||'about';
 const data=location.pathname==='/'?{title:lang==='az'?'İlkin Fərəcov | Kibertəhlükəsizlik və Red Team':'Ilkin Farajov | Cybersecurity & Red Team Portfolio',description:lang==='az'?'İlkin Fərəcovun kibertəhlükəsizlik portfolio-su: Red Team, pentest, veb və Active Directory təhlükəsizliyi.':'Cybersecurity portfolio of Ilkin Farajov, featuring Red Team, penetration testing, web and Active Directory security.'}:(seoContent[view]?.[lang]||seoContent.about[lang]);
 const canonical=location.pathname==='/'?'https://ilkinferecov.com/':'https://ilkinferecov.com'+routePath(lang,view);
 const azLanguageLink=document.getElementById('lang-az'),enLanguageLink=document.getElementById('lang-en');
 azLanguageLink.href=routePath('az',view);
 enLanguageLink.href=routePath('en',view);
 document.title=data.title;
 const displayName=lang==='en'?'Ilkin Farajov':'İlkin Fərəcov';
 const siteName=document.querySelector('meta[property="og:site_name"]');
 if(siteName)siteName.content=displayName;
 const authorMeta=document.querySelector('meta[name="author"]');
 if(authorMeta)authorMeta.content=displayName;
 const appName=document.querySelector('meta[name="application-name"]');
 if(appName)appName.content=displayName;
 const imageAlt=document.querySelector('meta[property="og:image:alt"]');
 if(imageAlt)imageAlt.content=lang==='en'?'Ilkin Farajov — Cybersecurity, Penetration Testing and Red Team portfolio':'İlkin Fərəcov — Cybersecurity, Penetration Testing and Red Team portfolio';
 document.querySelectorAll('script[type="application/ld+json"]').forEach(script=>{
  try{
   const schema=JSON.parse(script.textContent);
   const updateNames=value=>{
    if(!value||typeof value!=='object')return;
    Object.keys(value).forEach(key=>{
     if(key==='name'&&typeof value[key]==='string'){
      if(value[key]==='İlkin Fərəcov')value[key]=displayName;
      else if(value[key]==='İlkin Fərəcov — Kibertəhlükəsizlik Portfolio')value[key]=lang==='en'?'Ilkin Farajov — Cybersecurity Portfolio':'İlkin Fərəcov — Kibertəhlükəsizlik Portfolio';
     }else updateNames(value[key]);
    });
   };
   updateNames(schema);
   script.textContent=JSON.stringify(schema,null,2);
  }catch(error){}
 });
 document.documentElement.lang=lang;
 document.querySelector('meta[name="description"]').content=data.description;
 document.querySelector('meta[property="og:title"]').content=data.title;
 document.querySelector('meta[property="og:description"]').content=data.description;
 document.querySelector('meta[property="og:url"]').content=canonical;
 document.querySelector('link[rel="canonical"]').href=canonical;
 document.querySelector('meta[name="twitter:title"]').content=data.title;
 document.querySelector('meta[name="twitter:description"]').content=data.description;
 document.querySelectorAll('link[data-hreflang]').forEach(el=>el.remove());
 ['az','en'].forEach(language=>{const link=document.createElement('link');link.rel='alternate';link.hreflang=language;link.href='https://ilkinferecov.com'+routePath(language,view);link.dataset.hreflang='true';document.head.appendChild(link);});
 const xdefault=document.createElement('link');xdefault.rel='alternate';xdefault.hreflang='x-default';xdefault.href='https://ilkinferecov.com/haqqimda';xdefault.dataset.hreflang='true';document.head.appendChild(xdefault);
}
function routePath(language,view){
 const azSlugs={about:'haqqimda',skills:'bacariqlar',projects:'layiheler',cve:'cve-ler',bounty:'bug-bounty',certs:'sertifikatlar'};
 const enSlugs={about:'about',skills:'skills',projects:'projects',cve:'cves',bounty:'hall-of-fame',certs:'certifications'};
 return '/'+(language==='az'?azSlugs:enSlugs)[view];
}
function navigateToView(view,replace=false){
 const next=routePath(lang,view);
 if(replace)history.replaceState({view,lang},'',next);else if(location.pathname!==next)history.pushState({view,lang},'',next);
 buttons.forEach(b=>b.classList.toggle('active',b.dataset.view===view));
 views.forEach(v=>{v.classList.toggle('active',v.id===view);if(v.id===view)animateSection(v);});
 updatePageTitle();
}
function readRoute(){
 const candidate=location.pathname.split('/').filter(Boolean)[0]||'haqqimda';
 const azRoutes={haqqimda:'about',bacariqlar:'skills',layiheler:'projects','cve-ler':'cve','bug-bounty':'bounty',sertifikatlar:'certs'};
 const enRoutes={about:'about',skills:'skills',projects:'projects',cves:'cve','hall-of-fame':'bounty',certifications:'certs'};
 if(azRoutes[candidate])return {language:'az',view:azRoutes[candidate],needsNormalize:false};
 if(enRoutes[candidate])return {language:'en',view:enRoutes[candidate],needsNormalize:false};
 return {language:'az',view:'about',needsNormalize:true};
}
buttons.forEach(b=>b.addEventListener('click',event=>{if(!document.getElementById(b.dataset.view))return;event.preventDefault();navigateToView(b.dataset.view);}));
window.addEventListener('popstate',()=>{const route=readRoute();try{const savedLanguage=localStorage.getItem('portfolio-language');if(savedLanguage==='az'||savedLanguage==='en')route.language=savedLanguage;}catch(_){}setLanguage(route.language,false);navigateToView(route.view,true);});

const aboutContact=document.querySelector('.about-contact');
if(aboutContact){
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduceMotion){
    aboutContact.classList.add('contact-started');
  }else{
    // Only hide the content after JS has initialized; it remains visible if scripts fail.
    aboutContact.classList.add('contact-anim-pending');
    window.setTimeout(()=>{
      aboutContact.classList.remove('contact-anim-pending');
      aboutContact.classList.add('contact-started');
    },3500);
  }
}
document.querySelectorAll('.copy-contact').forEach(button=>button.addEventListener('click',async()=>{
  const value=button.dataset.copy, label=button.querySelector('span'), status=button.parentElement.querySelector('.copy-status');
  const original=label.textContent;
  try{
    if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(value);}
    else{const field=document.createElement('textarea');field.value=value;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();const ok=document.execCommand('copy');field.remove();if(!ok)throw new Error('Copy failed');}
    label.textContent=lang==='az'?'Kopyalandı':'Copied';
    status.textContent='✓';
    button.setAttribute('aria-label',lang==='az'?'Kopyalandı':'Copied');
  }catch(error){label.textContent=lang==='az'?'Alınmadı':'Failed';status.textContent='';}
  window.setTimeout(()=>{label.textContent=lang==='az'?'Kopyala':'Copy';button.setAttribute('aria-label',original);status.textContent='';},1800);
}));

let lang='az';
function applyLocalizedName(){
 const heroName=document.querySelector('.hero h1 .name-text');
 const name=heroName?.querySelector(':scope > span:first-child');
 if(name)name.textContent=lang==='en'?'Ilkin Farajov':'İlkin Fərəcov';
}
function setLanguage(next,syncUrl=true){
  lang=next;
  try{localStorage.setItem('portfolio-language',lang);}catch(_){};
  try{localStorage.setItem('portfolio-language',lang);}catch(_){};
 document.querySelectorAll('[data-az]').forEach(el=>{if(el.dataset[lang]!==undefined)el.textContent=el.dataset[lang];});
 applyLocalizedName();
 buttons.forEach(b=>{b.textContent=b.dataset[lang];b.href=routePath(lang,b.dataset.view);});
 const azLink=document.getElementById('lang-az'),enLink=document.getElementById('lang-en');
 azLink.classList.toggle('active',lang==='az');
 enLink.classList.toggle('active',lang==='en');
 if(lang==='az'){azLink.setAttribute('aria-current','page');enLink.removeAttribute('aria-current');}else{enLink.setAttribute('aria-current','page');azLink.removeAttribute('aria-current');}
 if(syncUrl)navigateToView(document.querySelector('.view.active')?.id||'about');else updatePageTitle();
}
document.getElementById('lang-az').addEventListener('click',event=>{event.preventDefault();setLanguage('az');});
document.getElementById('lang-en').addEventListener('click',event=>{event.preventDefault();setLanguage('en');});
const lightThemeButton=document.getElementById('theme-light'),darkThemeButton=document.getElementById('theme-dark');
function replayIntroAnimations(){const animated=[document.querySelector('.hero h1 .name-text'),...document.querySelectorAll('.hero>.kicker,.hero>.role,.hero>.lead,.about-details>.kicker,.about-details>.about-block')];animated.forEach(el=>{if(!el)return;el.style.animation='none';void el.offsetWidth;el.style.animation='';});}
function setTheme(light){
 const root=document.documentElement;
 light=Boolean(light);
 root.classList.toggle('light',light);
 root.style.colorScheme=light?'light':'dark';
 lightThemeButton.classList.toggle('active',light);
 darkThemeButton.classList.toggle('active',!light);
 lightThemeButton.setAttribute('aria-pressed',String(light));
 darkThemeButton.setAttribute('aria-pressed',String(!light));
 try { localStorage.setItem('portfolio-theme',light?'light':'dark'); } catch (_) {}
}
window.setPortfolioTheme=mode=>setTheme(mode==='light');
// Theme buttons are handled by the delegated head-level listener.
// Start every fresh page load in dark mode.
setTheme(false);
const initialRoute=readRoute();
 try{const savedLanguage=localStorage.getItem('portfolio-language');if(savedLanguage==='az'||savedLanguage==='en')initialRoute.language=savedLanguage;}catch(_){}
 setLanguage(initialRoute.language,false);
window.addEventListener('pageshow',()=>{const currentRoute=readRoute();try{const savedLanguage=localStorage.getItem('portfolio-language');if(savedLanguage==='az'||savedLanguage==='en')currentRoute.language=savedLanguage;}catch(_){}setLanguage(currentRoute.language,false);navigateToView(currentRoute.view,true);});
if(location.pathname!=='/'){
 navigateToView(initialRoute.view,true);
 if(initialRoute.needsNormalize)history.replaceState({view:initialRoute.view,lang:initialRoute.language},'',routePath(initialRoute.language,initialRoute.view));
}else{
 buttons.forEach(b=>b.classList.toggle('active',b.dataset.view==='about'));
 views.forEach(v=>{v.classList.toggle('active',v.id==='about');if(v.id==='about')animateSection(v);});
 updatePageTitle();
}
