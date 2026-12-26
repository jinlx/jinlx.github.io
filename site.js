// The standalone interactive landscape switches in place; homepages have paired URLs.
(() => {
  const $=s=>document.querySelector(s);
  const root=document.documentElement;
  const query=new URLSearchParams(location.search);
  const scene=!!$("#atlas");
  const stored=key=>{try{return sessionStorage.getItem("notebook-"+key)}catch{return null}};
  const save=(key,val)=>{try{sessionStorage.setItem("notebook-"+key,val)}catch{}};
  root.dataset.light=(query.get('light')||stored('light'))==='night'?'night':'day';
  if(root.dataset.page==='home'){
    // Keep bookmarks from before the two homepages had separate URLs.
    if(['zh','en'].includes(query.get('lang'))){
      const dest=new URL(location.href);
      dest.pathname=query.get('lang')==='zh'?'/zh/':'/';
      dest.searchParams.delete('lang');
      if(dest.pathname!==location.pathname){
        location.replace(dest);
        return;
      }
      history.replaceState(history.state,'',dest);
    }
  }else if(scene){
    root.lang=(query.get('lang')||stored('language'))==='zh'?'zh-Hans':'en';
  }
  const lang=()=>root.lang.startsWith('zh');
  const light=$('.light');
  function sync(){
    save('light',root.dataset.light);
    save('language',lang()?'zh':'en');
    const night=root.dataset.light==='night';
    light.title=lang()?(night?'切换到白天':'切换到夜晚'):(night?'Switch to daylight':'Switch to night');
    light.setAttribute('aria-label',light.title);
  }
  function menu(show){
    $(".mast").classList.toggle("open",show);
    $(".menu").setAttribute("aria-expanded",String(show));
    if(show) $("#nav a").focus({preventScroll:true});
  }
  $(".menu").onclick=()=>menu(!$(".mast").classList.contains("open"));
  document.addEventListener("click",e=>{if(!e.target.closest(".menu")) menu(false);});
  document.addEventListener("keydown",e=>{
    if(e.key!=="Escape")return;
    if($(".mast").classList.contains("open")){menu(false); $(".menu").focus();}
    for(const item of document.querySelectorAll(".social a:is(:hover,:focus-visible),:is(.studyrow .meta,.research-citation):is(:hover,:focus-within)")){
      item.classList.add("dismissed");
    }
  });
  for(const item of document.querySelectorAll(".social a,.studyrow .meta,.research-citation")){
    const tip=item.querySelector('[role="tooltip"]');
    const link=tip?item.querySelector("a"):item;
    const prepare=()=>{
      item.classList.remove("dismissed");
      if(!tip)return;
      const rect=link.getBoundingClientRect();
      // In a quiz the tooltip is aligned to the whole citation row inside the dialog.
      if(item.classList.contains("research-citation") && !item.closest("dialog")){
        const center=(rect.width-tip.offsetWidth)/2;
        tip.style.left=Math.max(8-rect.left,Math.min(center,root.clientWidth-8-rect.left-tip.offsetWidth))+"px";
      }
      tip.classList.toggle("below",rect.top<tip.offsetHeight+6);
    };
    for(const event of ["mouseenter","focus"])link.addEventListener(event,prepare);
  }
  $(".mast").addEventListener("focusout",e=>{if(!$(".mast").contains(e.relatedTarget))menu(false);});

  if(root.dataset.page==='home' || !scene){
    const toggle=$('a.lang');
    if(toggle && ['academic','home'].includes(root.dataset.page)){
      // The same heading IDs exist in both editions of each academic page.
      const syncSection=()=>{toggle.hash=location.hash;};
      syncSection();
      window.addEventListener('hashchange',syncSection);
    }
    if(toggle && root.dataset.page==='paper'){
      // A topic can be a heading in one language and a list item in the other.
      // The Chinese post-figure bookmark (#four-findings) maps to its topic in English.
      const story=$('.publication-story');
      // Old bilingual articles used a fragment to select the language.
      function restoreBookmark(){
        if(story.id!=='english-summary' || location.hash!=='#chinese-summary')return;
        const dest=new URL(toggle.href);
        dest.search=location.search;
        dest.hash=location.hash;
        location.replace(dest);
      }
      restoreBookmark();
      window.addEventListener('hashchange',restoreBookmark);
      const sections=[...document.querySelectorAll(
        '#summary-pdf,.publication-story,#summary-figure,#four-findings,.publication-story [id^="topic-"],#summary-quiz,#paper-details,#recommended-citation'
      )];
      const paired=id=>id===story.id ? (lang()?'english-summary':'chinese-summary') : id;
      function syncPaperLink(){
        const linked=sections.find(el=>'#'+el.id===location.hash);
        const line=$('.mast').offsetHeight+48;
        // The citation near the end often cannot scroll all the way to the top.
        const atEnd=window.scrollY+innerHeight>=root.scrollHeight-2;
        const current=sections.filter(el=>el.getBoundingClientRect().top<=(atEnd?innerHeight:line)).pop();
        const keep=linked && linked.getBoundingClientRect().top>=0 && linked.getBoundingClientRect().top<innerHeight;
        toggle.hash=paired((keep?linked:current)?.id || '');
      }
      for(const event of ['focus','pointerdown','click','contextmenu'])toggle.addEventListener(event,syncPaperLink);
      window.addEventListener('pageshow',syncPaperLink);
      window.addEventListener('hashchange',syncPaperLink);
    }
    $('.menu').setAttribute('aria-label',lang()?'菜单':'Menu');
    if(!scene)light.onclick=()=>{root.dataset.light=root.dataset.light==='night'?'day':'night'};
  }
  sync();
  new MutationObserver(changes=>{
    sync();
    if(!changes.some(c=>c.attributeName==='data-light'))return;
    const url=new URL(location.href);
    url.searchParams.set('light',root.dataset.light);
    history.replaceState(history.state,'',url);
  }).observe(root,{attributes:true,attributeFilter:['data-light','lang']});
})();
