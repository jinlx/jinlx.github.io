function mountTools(ui) {
  const {$,all,root,tr,link}=ui;
  const guide = $('#fieldbook');
  const close = guide.querySelector('.close');
  const actions = all('[data-instrument]');
  const aircraft = $('.aircraft'), fleet = $('.fleet');
  const flights = {
    c130: {
      name:'WE-CAN · C‑130',
      story:[
        'The NSF/NCAR C‑130 sampled 27 fresh smoke plumes in the western U.S. Repeated passes through individual plumes showed how quickly the chemistry changed as the smoke drifted downwind.',
        'NSF/NCAR 的 C‑130 在美国西部的火场附近采集了 27 股烟羽的样本。飞机多次穿过同一股烟羽，我们就能对比前后的观测结果，看烟雾的成分变得有多快。'
      ]
    },
    dc8: {
      name:'FIREX-AQ · DC‑8',
      story:[
        'In 2019, NASA’s DC‑8 sampled smoke from a different set of fires. We compared those measurements with GEOS-Chem predictions to see whether the model showed the same biases across two fire seasons.',
        '2019 年，NASA 的 DC‑8 在其他火场采集了烟雾样本。我们把这批观测数据和 GEOS-Chem 的模拟结果作了对比，看看前一年发现的偏差是否再次出现。'
      ]
    }
  };
  const entries = {
    satellite: {
      name: ['TEMPO and TROPOMI','TEMPO 和 TROPOMI'],
      hint: ['Satellites · Smoke from space','卫星 · 从太空看烟雾'],
      type: ['Satellite instruments','卫星观测'],
      intro: [
        'Aircraft and ground stations give us detailed measurements at specific locations. Satellites let us see how air pollution varies across entire regions.',
        '飞机和地面站能细致地观测局地的大气成分。借助卫星，我们还能看到污染物在整个区域的分布。'
      ],
      use: [
        'TEMPO scans North America about once an hour during daylight, showing how pollution changes throughout the day. TROPOMI maps nearly the entire globe each day, so we can compare pollution across regions and fire seasons.',
        '白天，TEMPO 大约每小时扫描一次北美，能看出空气污染从早到晚的变化。TROPOMI 每天的观测范围几乎覆盖全球，方便我们比较不同地区、不同年份野火季的空气污染情况。'
      ],
      caption: ['Both instruments map nitrogen dioxide and formaldehyde, two gases that help us study ozone formation.', '两台仪器都能观测二氧化氮和甲醛的分布，帮助我们研究臭氧是怎样生成的。'],
      links: [
        ['NASA · TEMPO', 'NASA · TEMPO', 'https://weather.ndc.nasa.gov/tempo/mission.html'],
        ['ESA · TROPOMI', 'ESA · TROPOMI', 'https://esoc.esa.int/content/sentinel-5p']
      ]
    },
    flight: {
      name: ['WE-CAN and FIREX-AQ', 'WE-CAN 和 FIREX-AQ'],
      hint: ['Research planes · Sampling smoke', '科研飞机 · 穿烟采样'],
      type: ['Aircraft campaigns', '飞机观测'],
      use: [
        'Research aircraft sample wildfire smoke near the fire and farther downwind. I use these measurements to study what fires emit and how chemical reactions change the smoke as it travels.',
        '科研飞机既在火场附近采样，也追踪随风飘远的烟雾。我用这些数据研究野火排放了哪些物质，以及它们在大气中发生了哪些化学变化。'
      ],
      links: [
        ['WE-CAN', 'WE-CAN 项目', 'https://www.eol.ucar.edu/field_projects/we-can'],
        ['FIREX-AQ', 'FIREX-AQ 项目', 'https://csl.noaa.gov/projects/firex-aq/']
      ],
      studies: ['emissions','age']
    },
    station: {
      name: ['Missoula Science Observatory (MSO)', '米苏拉科学观测站（MSO）'],
      hint: ['Ground station · Local air monitor', '地面监测站 · 实测空气'],
      type: ['Ground observations', '地面观测'],
      intro: [
        'Wildfire smoke can travel for days before reaching a community. The gases we measure at ground level offer clues to how the smoke changed along the way.',
        '野火烟雾有时要飘上好几天才到城里。看看烟里还剩下哪些气体、各有多少，就能推断烟雾在途中发生了哪些变化。'
      ],
      use: [
        'In September 2020, we combined hourly measurements of 75 organic gases in Missoula, Montana, with local ozone and fine particle data. We used these observations to identify the pollutants people breathed and assess potential health risks.',
        '2020 年 9 月，野火烟雾笼罩了蒙大拿州米苏拉市。我们在当地逐小时跟踪 75 种有机气体的浓度变化，再结合臭氧和细颗粒物的监测数据，了解居民吸入了哪些污染物，并评估潜在的健康风险。'
      ],
      caption: ['Satellites see smoke overhead. Ground stations measure what reaches us.', '卫星能看到空中的烟。地面站能测出哪些污染物到了我们身边。'],
      links: [
        ['Missoula data', '米苏拉观测数据', 'https://doi.org/10.5281/zenodo.18209324'],
        ['Methods', '观测方法', 'https://acp.copernicus.org/articles/26/11047/2026/#section2']
      ],
      studies: ['transport']
    },
    model: {
      name: ['GEOS-Chem and F0AM', 'GEOS-Chem 和 F0AM'],
      hint: ['Computer models · Simulating smoke', '大气模型 · 模拟烟雾'],
      type: ['Atmospheric chemistry models', '大气化学模型'],
      intro: [
        'I use GEOS-Chem to simulate where smoke travels and how it affects air quality downwind. I check its predictions against aircraft and ground measurements.',
        '我用 GEOS-Chem 模拟烟雾会飘到哪里，怎样影响下风向的空气质量，再用飞机和地面站的观测数据检验模拟结果。'
      ],
      use: [
        'With F0AM, I zoom in on a single smoke plume. This plume-scale model lets me test which chemical reactions make ozone form faster in some plumes than in others.',
        '为什么有的烟羽里臭氧生成得更快？我用专门模拟单股烟羽的模型 F0AM，测试究竟是哪些化学反应拉开了差距。'
      ],
      caption: ['The dashed line shows the flight path through the GEOS-Chem grid.', '方格代表 GEOS-Chem 的网格，虚线是科研飞机的航线。'],
      links: [
        ['GEOS-Chem', 'GEOS-Chem', 'https://geoschem.github.io/'],
        ['F0AM', 'F0AM', 'https://github.com/AirChem/F0AM'],
        ['GEOS-Chem guide', 'GEOS-Chem 指南', 'https://geos-chem.readthedocs.io/en/stable/']
      ],
      studies: ['emissions','age','transport']
    }
  };
  // The short names follow the scene objects; the dialogs retain full details.
  const atlas=$('#atlas'), hint=document.createElement('span');
  hint.className='tool-hint';
  hint.setAttribute('aria-hidden','true');
  hint.hidden=true;
  atlas.append(hint);
  let owner=null;
  function clearHint(button=owner){
    if(owner!==button)return;
    owner=null;
    hint.hidden=true;
  }
  function showHint(button){
    if(guide.open)return;
    owner=button;
    const kind=button.dataset.instrument;
    hint.textContent=entries[kind].hint[ui.language];
    hint.hidden=false;
    const bounds=atlas.getBoundingClientRect(),box=button.getBoundingClientRect();
    const center=box.left-bounds.left+(box.width-hint.offsetWidth)/2;
    const above=box.top-bounds.top-hint.offsetHeight-7;
    hint.style.left=Math.max(8,Math.min(center,bounds.width-hint.offsetWidth-8))+'px';
    hint.style.top=(above<6||kind==='satellite' ? box.bottom-bounds.top+6 : above)+'px';
  }
  document.addEventListener('keydown',e=>{if(e.key==='Escape')clearHint()});
  window.addEventListener('resize',()=>clearHint());
  function labelButtons() {
    for (const button of actions) {
      const entry = entries[button.dataset.instrument];
      const label = button === aircraft
        ? flights[aircraft.dataset.craft].name + tr(' · Aircraft campaigns',' · 飞机观测')
        : entry.name[ui.language] + ' · ' + entry.type[ui.language];
      if (button.closest('#atlas')) {
        button.setAttribute('aria-label',label);
      }else{
        button.setAttribute('aria-label',button.textContent.trim()+' · '+entry.name[ui.language]);
      }
    }
  }
  function selectFlight(id) {
    for (const button of fleet.querySelectorAll('button'))
      button.setAttribute('aria-pressed',String(button.dataset.craft===id));
    $('#guide-intro').textContent=flights[id].story[ui.language];
  }
  for (const button of fleet.querySelectorAll('button')) {
    button.addEventListener('click',()=>{
      selectFlight(button.dataset.craft);
      aircraft?.dispatchEvent(new CustomEvent('chooseflight',{detail:button.dataset.craft}));
    });
  }
  function openGuide(kind) {
    clearHint();
    const entry=entries[kind];
    guide.dataset.kind=kind;
    for (const key of ['type','name','intro','use','caption'])
      $('#guide-'+key).textContent=entry[key]?.[ui.language] || '';
    guide.querySelector('.overhead').hidden=kind==='flight';
    const use=$('#guide-use');
    if(kind==='flight') fleet.before(use);
    else $('#guide-intro').after(use);
    fleet.hidden=kind!=='flight';
    if(!fleet.hidden) {
      fleet.setAttribute('aria-label',tr('Choose an aircraft campaign','选择飞机观测项目'));
      selectFlight(aircraft?.dataset.craft||"c130");
    }
    const resources=$('#guide-links');
    resources.replaceChildren();
    for (const [en,zh,url] of entry.links) link(resources,tr(en,zh),url);
    const related=$('#guide-studies');
    related.replaceChildren();
    for (const id of entry.studies || []) {
      const study=ui.studyFor(id);
      if(!study) continue;
      const url=tr('/','/zh/')+'publications/'+study.slug+'/';
      link(related,study.short+' '+study.date,url);
    }
    related.hidden=!related.childElementCount;
    if(!related.hidden){
      const label=document.createElement('span');
      label.textContent=tr('Study summaries:', '论文解读：');
      related.prepend(label);
    }
    guide.showModal();
    guide.scrollTop=0;
    close.focus({preventScroll:true});
  }
  for (const button of actions) {
    const kind=button.dataset.instrument;
    button.addEventListener('click',()=>openGuide(kind));
    const object=$('#atlas [data-instrument="'+kind+'"]');
    if(button===object){
      button.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')showHint(button)});
      button.addEventListener('pointerleave',()=>{if(!button.matches(':focus-visible'))clearHint(button)});
      button.addEventListener('focus',()=>{
        // Let the animation bring an off-screen aircraft into view first.
        if(button.matches(':focus-visible'))requestAnimationFrame(()=>{
          if(button.matches(':focus-visible'))showHint(button);
        });
      });
      button.addEventListener('blur',()=>clearHint(button));
    }else{
      for (const event of ['pointerenter','pointerleave','focus','blur'])
        button.addEventListener(event,()=>object?.classList.toggle('lit',event==='pointerenter'||event==='focus'));
    }
  }
  close.onclick=()=>guide.close();
  guide.addEventListener('click',e=>{if(e.target===guide)guide.close()});
  new MutationObserver(labelButtons).observe(root,{attributes:true,attributeFilter:['lang']});
  if(aircraft)new MutationObserver(labelButtons).observe(aircraft,{attributes:true,attributeFilter:['data-craft']});
  labelButtons();
}
// Animate the four existing panorama textures in the browser. No network dependencies.
