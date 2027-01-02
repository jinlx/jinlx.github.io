function startNotebook(chapter, fieldArt, mountTools, mountScene) {
  const {stops,studies}=chapter;
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const root = document.documentElement;
  const home = root.dataset.page==="home";
  const pins = stops.map(stop => $('.pin[data-stop="'+stop.id+'"]'));
  pins.forEach((pin,i)=>pin.querySelector(".sign").dataset.number=i+1);
  const panel = $("#study");
  const params = new URLSearchParams(location.search);
  const title = document.title;
  const pageLinks = all("[data-local]").map(a=>[a,a.getAttribute('href')]);
  const translatedLinks = all("[data-zh-url]").map(a=>[a,a.getAttribute('href')]);
  function syncLinks(){
    for(const [link,href] of translatedLinks)link.setAttribute('href',tr(href,link.dataset.zhUrl));
    for(const [link,href] of pageLinks){
      const url=new URL(href,location.href);
      if(language)url.searchParams.set("lang","zh");
      if(root.dataset.light==="night")url.searchParams.set("light","night");
      link.href=url.href;
    }
  }
  if(params.get("light")==="night")root.dataset.light="night";
  const translations = all("[data-zh]").map(el => [el,el.textContent,el.dataset.zh]);
  let language=root.lang==="zh-Hans"?1:0, active=0;
  const visited = new Set();
  const tr = (en,zh) => language ? zh : en;
  // Update the shareable link without scrolling or adding a history entry per quiz.
  function shareView(stop){
    const url=new URL(location.href);
    if(!home)url.searchParams.set("lang",tr("en","zh"));
    if(stop)url.hash=stop;
    if(url.href!==location.href)history.replaceState(history.state,"",url);
    if(home)$(".lang").hash=url.hash;
  }
  function add(parent,tag,content,className){
    const el=document.createElement(tag);
    if(content) el.textContent=content;
    if(className) el.className=className;
    parent.append(el);
    return el;
  }
  function link(parent,label,href){
    const a=add(parent,"a",label);
    a.href=href;
    return a;
  }
  function readingList(){
    for(const figure of all("[data-illustration]")){
      if(figure.dataset.illustration)figure.innerHTML=fieldArt.sketch(figure.dataset.illustration,tr);
    }
  }
  function syncLight(){
    syncLinks();
    const night=root.dataset.light==="night";
    // The browser selects the responsive artwork only on the first night view.
    const template=night && $("#night-scene");
    if(template)template.replaceWith(template.content);
    const background=$(night?".night img":".day img");
    if(background)root.style.setProperty("--art",'url("'+background.getAttribute("src")+'")');
    const title=night ? tr("Switch to daylight","切换到白天") : tr("Switch to night","切换到夜晚");
    for(const button of all(".sky,.light")){
      button.title=title;
      button.setAttribute("aria-label",title);
    }
  }
  for(const b of all(".light,.sky")) b.onclick=()=>{
    root.dataset.light=root.dataset.light==="day"?"night":"day";
    syncLight();
    progress();
  };
  function paint(){
    root.lang=tr("en","zh-Hans");
    if(!home)document.title=tr(title,"金理旭 Lixu Jin · "+chapter.title[1]);
    for (const [el,en,zh] of translations) el.textContent=tr(en,zh);
    $(".lang").textContent=tr("中文","EN");
    $(".lang").lang=tr("zh-Hans","en");
    $(".lang").setAttribute("aria-label",tr("切换到中文","Switch to English"));
    $(".menu").setAttribute("aria-label",tr("Menu","菜单"));
    $("#nav").setAttribute("aria-label",tr("Main","主导航"));
    all(".close").forEach(b=>b.setAttribute("aria-label",tr("Close","关闭")));
    $("#atlas").setAttribute("aria-label",chapter.description[language]);
    if($(".day img"))$(".day img").alt=chapter.alt[language];
    if($(".chapters"))$(".chapters").setAttribute("aria-label",tr("Research themes","研究主题"));
    syncLight();
    readingList();
    progress();
  }
  if(!home)$(".lang").onclick=()=>{language=1-language;paint();shareView();};
  function progress(){
    pins.forEach((b,i)=>{
      b.classList.toggle("seen",visited.has(i));
      b.setAttribute("aria-label",tr("Quiz "+(i+1)+": ","第"+(i+1)+"题：")+pinLabel(i)+(visited.has(i)?tr(" · Read again"," · 再读一次"):""));
    });
    $("#invite").hidden=visited.size<stops.length;
    if(!$("#invite").hidden) {
      const day=root.dataset.light==="day";
      const hint=day ? tr(" Tap the sun for the night view.","点一下太阳，看看夜景吧。")
                     : tr(" Tap the moon to bring back daylight.","点一下月亮，回到白天吧。");
      $("#invite").textContent=tr("You’ve seen all four answers.","四道题都看完了。")+($(".sky")?hint:"");
    }
  }
  function pinLabel(i){return pins[i].querySelector(".pinname").textContent;}
  function offerGuesses(stop){
    const guesses=$("#guesses"), check=$(".reveal"), choices=stop.choices[language];
    guesses.replaceChildren();
    const paired=Boolean(stop.views[0].prompt);
    guesses.classList.toggle("paired",paired);
    check.disabled=paired;
    if(!paired){
      check.textContent=tr("Show answer","看答案");
      check.onclick=()=>reveal(null);
      choices.forEach((label,n)=>{
        const guess=add(guesses,"button",label);
        guess.type="button";
        guess.onclick=()=>reveal(n);
      });
      return;
    }
    // A choice in either row can be revised without revealing the other answer.
    const picks=stop.views.map(()=>null);
    stop.views.forEach((view,i)=>{
      const group=add(guesses,"fieldset");
      const legend=add(group,"legend");
      add(legend,"span",String(i+1));
      legend.append(" "+view.prompt[language]);
      const row=add(group,"div",null,"options");
      choices.forEach((choice,n)=>{
        const label=add(row,"label");
        const radio=add(label,"input");
        radio.type="radio";
        radio.name=stop.id+"-"+i;
        radio.value=String(n);
        radio.onchange=()=>{
          picks[i]=n;
          check.disabled=picks.includes(null);
        };
        add(label,"span",choice);
      });
    });
    check.textContent=tr("Check answers","看答案");
    check.onclick=()=>reveal(picks);
  }
  function showFeedback(stop,selection){
    const verdict=$("#verdict"), choices=stop.choices[language];
    const paired=Boolean(stop.views[0].prompt);
    const items=paired?stop.views:[stop];
    verdict.replaceChildren();
    verdict.hidden=false;
    verdict.classList.toggle("split",paired);
    items.forEach((item,i)=>{
      // Skipping or reopening a quiz is not an incorrect guess.
      const graded=selection!==null;
      const correct=graded && (paired?selection[i]:selection)===item.right;
      const row=add(verdict,"div",null,"result");
      row.id="result-"+i;
      row.dataset.state=graded?(correct?"right":"wrong"):"review";
      if(graded)add(row,"span",null,"result-mark").setAttribute("aria-hidden","true");
      const copy=add(row,"div",null,"result-copy");
      const title=add(copy,"div",null,"result-title");
      if(graded){
        add(title,"strong",correct?tr("Spot on!","答对了！"):tr("Good guess","其实不是"));
      }else if(!paired){
        add(title,"strong",tr("Answer","答案"));
      }
      if(paired)add(title,"span",item.label[language],"result-topic");
      const answer=add(copy,"div",null,"result-answer");
      if(graded && (paired || !correct))add(answer,"span",tr("Answer: ","答案："));
      add(answer,"strong",choices[item.right]);
    });
    verdict.setAttribute("aria-labelledby",items.map((_,i)=>"result-"+i).join(" "));
  }
  function showStudy(i,retry=false,direct=false){
    const s=stops[i];
    active=i;
    shareView(s.id);
    $("#book-title").textContent=tr("Quick quiz","猜一猜");
    $("#step").textContent=(i+1)+" / "+stops.length;
    $("#station").textContent=pinLabel(i);
    if(!panel.open)panel.showModal();
    panel.dataset.stop=s.id;
    if(direct || (visited.has(i) && !retry))return reveal(null,direct);
    panel.classList.remove("reading");
    $("#takeaway").removeAttribute("aria-live");
    $("#station").hidden=$("#setting").hidden=false;
    $("#verdict").hidden=$("#finding").hidden=true;
    $("#question").textContent=s.question[language];
    $("#question").setAttribute("aria-describedby","setup");
    $("#setup").textContent=s.setup[language];
    $("#setting").textContent=s.setting[language];
    const sketch=$("#sketch");
    sketch.innerHTML=fieldArt.sketch(s.id,tr);
    if(s.sketchAlt){
      sketch.removeAttribute("aria-hidden");
      sketch.setAttribute("role","img");
      sketch.setAttribute("aria-label",s.sketchAlt[language]);
    } else {
      sketch.setAttribute("aria-hidden","true");
      sketch.removeAttribute("role");
      sketch.removeAttribute("aria-label");
    }
    $("#sketch").hidden=false;
    $("#views").hidden=true;
    offerGuesses(s);
    $("#answer").hidden=true;
    $("#quiz").hidden=false;
    focusHeading();
  }
  function focusHeading(){
    panel.scrollTop=0;
    $("#question").focus({preventScroll:true});
  }
  function compare(index){
    const s=stops[active], view=s.views[index];
    all(".switcher button").forEach((b,k)=>b.setAttribute("aria-pressed",String(k===index)));
    const plot=$("#display");
    plot.hidden=Boolean(view.textOnly);
    if(plot.hidden){
      plot.replaceChildren();
      plot.removeAttribute("aria-label");
    }else{
      plot.setAttribute("aria-label",view.label[language]);
      plot.innerHTML=fieldArt.plot(s.id,view.metric ?? index,tr);
    }
    $("#question").textContent=view.heading[language];
    $("#finding").textContent=view.body[language];
  }
  function citePaper(id,study){
    const anchor=$("#"+id), tip=$("#"+id+"-title");
    anchor.href="https://doi.org/"+study.doi;
    anchor.textContent=(study.short||study.journal)+" "+study.date;
    // Reuse the translated paper title already shown under What we found.
    const title=$("#paper-title-"+study.slug+" span");
    tip.replaceChildren();
    add(tip,"strong",study.journal).lang="en";
    add(tip,"br");
    add(tip,"span",title?.textContent||study.slug);
  }
  function reveal(selection,direct=false){
    const s=stops[active];
    // A shortcut to a finding should leave its map question available.
    if(!direct) visited.add(active);
    progress();
    panel.classList.add("reading");
    $("#quiz").hidden=$("#sketch").hidden=$("#setting").hidden=$("#station").hidden=true;
    $("#answer").hidden=$("#views").hidden=$("#finding").hidden=false;
    $("#again").textContent=direct?tr("Try the quiz","试试这道题"):
      selection===null?tr("Back to question","返回题目"):tr("Try again","再猜一次");

    showFeedback(s,selection);
    const controls=$(".switcher");
    const singleColumn=s.views.some(view=>view.textOnly);
    panel.classList.toggle("single-column",singleColumn);
    controls.setAttribute("aria-label",singleColumn?tr("Choose a topic","切换主题"):tr("Choose a chart","切换图表"));
    controls.replaceChildren();
    controls.hidden=s.views.length<2;
    s.views.forEach((view,index)=>{
      const b=add(controls,"button",view.label[language]);
      b.type="button";
      b.setAttribute("aria-controls",view.textOnly?"takeaway":"display takeaway");
      b.onclick=()=>compare(index);
    });
    compare(0);
    $("#takeaway").setAttribute("aria-live","polite");
    $("#question").removeAttribute("aria-describedby");
    const mainStudy=studies[s.study];
    const storyLink=$("#story");
    if(storyLink){
      storyLink.href=tr("/","/zh/")+"publications/"+mainStudy.slug+"/";
      storyLink.textContent=tr("Read the plain-language story","阅读完整通俗解读");
    }
    const related=studies[s.relatedStudy];
    $("#paper-label").textContent=related?tr("Related papers:","相关论文："):tr("Paper:","论文原文：");
    citePaper("original",mainStudy);
    $("#related-paper").hidden=!related;
    if(related)citePaper("related",related);
    else{
      $("#related").removeAttribute("href");
      $("#related").textContent="";
      $("#related-title").replaceChildren();
    }
    const todo=stops.map((_,n)=>(active+n+1)%stops.length).find(n=>n!==active && !visited.has(n));
    $("#next").textContent=todo===undefined ? tr("Back to the scene","回到主画面"):tr("Next quiz","下一题");
    $("#next").classList.toggle("has-next",todo!==undefined);
    $("#next").onclick=()=>todo===undefined?panel.close():showStudy(todo);
    panel.scrollTop=0;
    $("#verdict").focus({preventScroll:true});
  }
  $("#again").onclick=()=>showStudy(active,true);
  panel.querySelector(".close").onclick=()=>panel.close();
  panel.addEventListener("click",e=>{if(e.target===panel)panel.close()});
  pins.forEach((pin,i)=>{pin.onclick=()=>showStudy(i);});
  for(const button of all("[data-result]")){
    const i=stops.findIndex(stop=>stop.id===button.dataset.result);
    if(i<0)continue;
    if(fieldArt.spotlight)button.querySelector(".spot-illustration").innerHTML=fieldArt.spotlight(stops[i].id);
    button.onclick=()=>showStudy(i,false,true);
    button.hidden=false;
  }
  paint();
  function followLink(){
    const id=location.hash.slice(1);
    const index=stops.findIndex(stop=>stop.id===id);
    if(index>=0){
      $("#atlas").scrollIntoView({block:"center",behavior:"instant"});
      showStudy(index);
    }
  }
  window.addEventListener("hashchange",followLink);
  panel.addEventListener("close",()=>{
    if(panel.open)return;
    if(stops.some(s=>"#"+s.id===location.hash))shareView("atlas");
    if(document.activeElement===document.body)pins[active].focus({preventScroll:true});
  });
  followLink();
  const studyFor=id=>studies[stops.find(stop=>stop.id===id)?.study];
  const ui={$,all,root,panel,tr,link,studyFor,get language(){return language;}};
  if(mountTools)mountTools(ui);
  if(mountScene)mountScene(ui);
}
"use strict";
// Ink illustrations and small, self-contained diagrams. No network or chart libraries.
