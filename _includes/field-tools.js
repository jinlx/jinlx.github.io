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
        'In 2018, the NSF/NCAR C‑130 sampled 27 plumes near wildfires in the western U.S. Three widely used fire inventories listed every fire we sampled. We used data from the full campaign to check how much those fires emitted.',
        '2018 年，NSF/NCAR 的 C‑130 在美国西部的火场附近观测了 27 股烟。三套常用的野火排放清单都记录了这些火灾。至于排放量估得准不准，我们用整个观测期间的数据做了检验。'
      ]
    },
    dc8: {
      name:'FIREX-AQ · DC‑8',
      story:[
        'In 2019, NASA’s DC‑8 sampled smoke from a different set of fires. We saw the same pattern as in WE-CAN: most organic gases were more abundant in the smoke than GEOS-Chem predicted.',
        '2019 年，NASA 的 DC‑8 飞机在别的火场也测到了相似的结果。和前一年一样，烟里大多数有机气体的浓度都比 GEOS-Chem 模型预测的高。'
      ]
    }
  };
  const entries = {
    satellite: {
      name: ['TEMPO and TROPOMI','TEMPO 和 TROPOMI'],
      type: ['Satellite instruments','卫星观测'],
      intro: [
        'TEMPO scans North America about once an hour during daylight. It shows how air pollution changes over the course of a day.',
        '白天，TEMPO 大约每小时观测一次北美。把早上和下午的观测图放在一起，就能看出空气污染有哪些变化。'
      ],
      use: [
        'TROPOMI covers nearly the whole globe each day, so researchers can compare air pollution across regions.',
        'TROPOMI 每天的观测范围几乎覆盖全球，方便研究人员比较不同地区的空气污染情况。'
      ],
      caption: ['Both instruments map gases such as nitrogen dioxide and formaldehyde.', '两台仪器都能观测大气中二氧化氮和甲醛等气体的分布。'],
      links: [
        ['NASA · TEMPO', 'NASA · TEMPO', 'https://weather.ndc.nasa.gov/tempo/mission.html'],
        ['ESA · TROPOMI', 'ESA · TROPOMI', 'https://esoc.esa.int/content/sentinel-5p']
      ]
    },
    flight: {
      name: ['WE-CAN and FIREX-AQ', 'WE-CAN 和 FIREX-AQ'],
      type: ['Aircraft campaigns', '飞机观测'],
      use: [
        'Research planes crossed the smoke repeatedly as it drifted downwind. I use those measurements to study what fires emit and how the mixture changes along the way.',
        '科研飞机在离火场不同距离的地方反复穿过烟带。我用这些数据研究野火排出了哪些气体，烟飘远后成分又有什么变化。'
      ],
      links: [
        ['WE-CAN', 'WE-CAN 项目', 'https://www.eol.ucar.edu/field_projects/we-can'],
        ['FIREX-AQ', 'FIREX-AQ 项目', 'https://csl.noaa.gov/projects/firex-aq/']
      ],
      studies: ['emissions','age']
    },
    station: {
      name: ['Ground measurements in Missoula', '米苏拉的地面观测'],
      type: ['Missoula Science Observatory (MSO)', '米苏拉科学观测站（MSO）'],
      intro: [
        'In September 2020, smoke from fires across the western U.S. reached Missoula, Montana. Much of it had traveled for days.',
        '2020 年 9 月，美国西部多地的野火烟雾飘到了蒙大拿州米苏拉市。不少烟雾已经在空中飘了好几天。'
      ],
      use: [
        'We tracked hourly averages for 75 organic gases at the observatory. Together with local ozone and fine particle measurements, these data showed what people were breathing far from the fires.',
        '我们在观测站测了 75 种有机气体，算出每小时的平均浓度，再结合当地的臭氧和细颗粒物数据，看看远离火场的人们吸进了哪些污染物。'
      ],
      caption: ['Ground stations can pick up changes in smoke chemistry far from a fire.', '烟飘了几天，地面观测仍能看出它的成分在途中发生了哪些变化。'],
      links: [
        ['Missoula data', '米苏拉观测数据', 'https://doi.org/10.5281/zenodo.18209324'],
        ['Methods', '观测方法', 'https://acp.copernicus.org/articles/26/11047/2026/#section2']
      ],
      studies: ['transport']
    },
    model: {
      name: ['GEOS-Chem', 'GEOS-Chem'],
      type: ['Atmospheric chemistry model', '大气化学模型'],
      intro: [
        'GEOS-Chem is an open-source model. It uses weather and emissions data to simulate where smoke travels and how its chemistry changes.',
        'GEOS-Chem 是一个开源大气化学模型。它根据气象和排放数据，模拟烟雾往哪儿飘、成分怎么变。'
      ],
      use: [
        'For each aircraft measurement, I check what the model predicted at that time, place and altitude. I can then see which gas concentrations it got right and which it missed.',
        '我按飞机采样的时间、地点和高度，找出模型里对应的气体浓度。再和实测值一比，就知道哪些气体的浓度算高了，哪些算低了。'
      ],
      caption: ['The dashed line traces a flight through the model grid.', '虚线是飞行路线，方格是模型网格。'],
      links: [
        ['GEOS-Chem project', 'GEOS-Chem 官网', 'https://geoschem.github.io/'],
        ['Documentation', '模型使用指南', 'https://geos-chem.readthedocs.io/en/stable/']
      ],
      studies: ['emissions','transport']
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
    hint.textContent=kind==='station' ? tr('MSO · Ground observations','MSO · 地面观测')
      : entries[kind].name[ui.language];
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
    if(!related.hidden)related.prepend(tr('My research:', '相关研究：'));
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
