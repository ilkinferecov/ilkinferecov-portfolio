const az=document.getElementById('az'),en=document.getElementById('en');
function setLanguage(lang){document.documentElement.lang=lang;document.querySelectorAll('[data-az]').forEach(el=>el.textContent=el.dataset[lang]);az.classList.toggle('active',lang==='az');en.classList.toggle('active',lang==='en');az.setAttribute('aria-pressed',String(lang==='az'));en.setAttribute('aria-pressed',String(lang==='en'));document.title=lang==='az'?'404 — Səhifə tapılmadı | İlkin Fərəcov':'404 — Page not found | İlkin Fərəcov';}
az.addEventListener('click',()=>setLanguage('az'));en.addEventListener('click',()=>setLanguage('en'));
const light=document.getElementById('light'),dark=document.getElementById('dark');
function setTheme(isLight){document.documentElement.classList.toggle('light',isLight);light.classList.toggle('active',isLight);dark.classList.toggle('active',!isLight);light.setAttribute('aria-pressed',String(isLight));dark.setAttribute('aria-pressed',String(!isLight));}
const chooseTheme=isLight=>{setTheme(isLight);try{localStorage.setItem('portfolio-theme',isLight?'light':'dark')}catch(_){}};
light.addEventListener('click',()=>chooseTheme(true));dark.addEventListener('click',()=>chooseTheme(false));
setTheme(document.documentElement.classList.contains('light'));
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('back').addEventListener('click',event=>{if(history.length>1){event.preventDefault();history.back();}});
