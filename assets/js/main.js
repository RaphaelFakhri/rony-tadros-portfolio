
// Dark mode toggle, current year, and small UX niceties
(function(){
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('theme');
  if(saved === 'light'){ root.classList.add('light'); toggle?.setAttribute('aria-pressed', 'true'); }

  toggle?.addEventListener('click', ()=>{
    const isLight = root.classList.toggle('light');
    toggle.setAttribute('aria-pressed', String(isLight));
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const id = a.getAttribute('href') || "";
      const el = document.querySelector(id);
      if(el){
        e.preventDefault();
        el.scrollIntoView({behavior:'smooth', block:'start'});
        history.pushState(null, "", id);
      }
    });
  });
})();
