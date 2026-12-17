(() => {
  const root=document.documentElement;
  const button=document.querySelector('.theme-toggle');
  const meta=document.querySelector('meta[name="theme-color"]');
  const key='portfolio-theme';
  function apply(light){
    root.dataset.theme=light?'light':'dark';
    button.setAttribute('aria-pressed',String(light));
    meta.content=light?'#faf8f3':'#000000';
    document.dispatchEvent(new Event('themechange'));
  }
  button.setAttribute('aria-pressed',String(root.dataset.theme==='light'));
  button.hidden=false;
  button.addEventListener('click',()=>{
    apply(root.dataset.theme!=='light');
    try{localStorage.setItem(key,root.dataset.theme)}catch{}
  });
  window.addEventListener('storage',event=>{
    if(event.key===key||event.key===null)apply(event.newValue==='light');
  });
  window.addEventListener('pageshow',event=>{
    if(event.persisted){
      try{apply(localStorage.getItem(key)==='light')}catch{}
    }
  });
})();
