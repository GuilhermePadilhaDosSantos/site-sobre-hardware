// Tabs, search, theme and font controls (minimal, accessible)
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');
const searchInput = document.getElementById('search');
const themeToggle = document.getElementById('themeToggle');
const fontInc = document.getElementById('fontIncrease');
const fontDec = document.getElementById('fontDecrease');

function showSection(id){
  sections.forEach(s=>s.classList.toggle('active', s.id===id));
  navBtns.forEach(b=>b.classList.toggle('active', b.getAttribute('data-target')===id));
  document.getElementById(id).focus();
}

// init nav listeners
navBtns.forEach(btn=> btn.addEventListener('click', ()=> showSection(btn.getAttribute('data-target'))));

// Search simple: filtra seções por texto e mostra primeiras matches
searchInput.addEventListener('input', (e)=>{
  const q = e.target.value.trim().toLowerCase();
  if(!q){ sections.forEach(s=>s.classList.remove('hidden')); return; }
  sections.forEach(s=>{
    const text = s.innerText.toLowerCase();
    const match = text.includes(q);
    s.classList.toggle('hidden', !match);
    if(match){ showSection(s.id); }
  });
});

// Theme persistence
const savedTheme = localStorage.getItem('site-theme') || 'theme-light';
document.body.classList.remove('theme-light','theme-dark');
document.body.classList.add(savedTheme);
themeToggle.addEventListener('click', ()=>{
  const next = document.body.classList.contains('theme-dark') ? 'theme-light' : 'theme-dark';
  document.body.classList.remove('theme-dark','theme-light');
  document.body.classList.add(next);
  localStorage.setItem('site-theme', next);
});

// Font size persistence (14,16,18,20)
let font = parseInt(localStorage.getItem('site-font') || document.body.getAttribute('data-font') || 16);
function setFontSize(v){ font = Math.min(20, Math.max(14, v)); document.body.setAttribute('data-font', font); localStorage.setItem('site-font', font); }
fontInc.addEventListener('click', ()=> setFontSize(font+2));
fontDec.addEventListener('click', ()=> setFontSize(font-2));
// apply on load
setFontSize(font);

// keyboard shortcuts: +/- change font, t toggle theme
document.addEventListener('keydown', (e)=>{
  if((e.key==='+' || e.key==='=') && (e.ctrlKey || e.metaKey)){ e.preventDefault(); setFontSize(font+2); }
  if((e.key==='-' ) && (e.ctrlKey || e.metaKey)){ e.preventDefault(); setFontSize(font-2); }
  if(e.key.toLowerCase()==='t' && (e.ctrlKey || e.metaKey)){ e.preventDefault(); themeToggle.click(); }
});