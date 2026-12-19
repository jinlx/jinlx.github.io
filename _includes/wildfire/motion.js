function mountScene({$,root,panel,tr}) {
  const scene = $('#atlas'), plane = $('.aircraft'), layer = $('.weather');
  const satellite = $('.orbiter');
  const freeze = $('.freeze');
  const craft=plane.querySelector('use');
  const ctx = layer.getContext('2d');
  const ground = $('.ground-haze'), mist = ground.getContext('2d');
  const walker = $('.walker'), station = $('.field-tower');
  let shoreWidth=0,shoreHeight=0,face=0,inlet=0,faceU=0,inletU=0;
  const compact = matchMedia('(max-width:680px)'), reduce = matchMedia('(prefers-reduced-motion:reduce)');
  // The same image node moves out of the template when night mode starts.
  const days = [$('.day img'),$('.night img') || $('#night-scene').content.querySelector('img')];
  const TAU = 2*Math.PI, clamp = (n,lo,hi)=>Math.max(lo,Math.min(hi,n));
  let W=0,H=0,pw=0,ready=false,inView=true,paused=reduce.matches;
  let blue,dark,t=0,last=0,frame=0,blend=0,requestID=0;
  let x=.435, held=false;
  let pass=.154, sw=0, sx=0, sy=0, opacity=1, satelliteHeld=false;
  const book=$('#fieldbook');
  const reading=()=>panel.open || book?.open;
  function translateFlight(){
    freeze.querySelector('span').textContent=paused?tr("Play","播放"):tr("Pause","暂停");
    freeze.classList.toggle('frozen',paused);
  }
  new MutationObserver(translateFlight).observe(root,{attributes:true,attributeFilter:['lang']});
  translateFlight();
  if(!ctx){
    freeze.hidden=true;
    return;
  }
  const off = (w,h) => { const canvas=document.createElement('canvas'); canvas.width=w; canvas.height=h; return canvas.getContext('2d'); };
  const step=(a,b,u)=>{u=clamp((u-a)/(b-a),0,1);return u*u*(3-2*u)};
  // Geometry is given in the texture's own coordinates, independent of display size.
  const geometry = {
    wide:{
      smoke:[[322,274,91,61],[392,217,115,88],[502,171,151,119],[610,153,135,105],[690,186,101,90],[275,299,56,34]],
      ribbon:[[533,202],[680,211],[787,237],[905,218],[1030,234],[1190,235],[1350,275],[1510,243],[1630,276],[1750,255],[1900,290],[2080,300]],
      valley:{start:508,high:208,low:452,depth:158},
      fire:[251,315], spread:108, nearY:180, band:120, width:2172,height:724
    },
    small:{
      smoke:[[187,639,58,53],[231,561,70,85],[278,514,115,112],[338,453,122,95],[419,481,97,90]],
      ribbon:[[349,488],[474,478],[579,459],[690,493],[798,491],[871,450],[950,469],[1060,505],[1190,499]],
      valley:{start:306,high:474,low:789,depth:204},
      fire:[160,682],spread:54,nearY:395,band:98,width:1254,height:1254
    }
  };
  let geo;
  // A feathered patch of adjacent sky moves under the aircraft. The underlying
  // picture stays intact for the reduced-motion view and for the reading list.
  function underflight(g,img,small) {
    const [l,top,w,h]=small?[416,216,460,196]:[932,168,377,170];
    const patch=off(w,h);
    if(small){
      patch.drawImage(img,848,top,151,h,0,0,w,h);
    }else{
      patch.drawImage(img,781,top,176,h,0,0,w,h);
      const right=off(w,h);
      right.drawImage(img,1281,top,190,h,0,0,w,h);
      const feather=right.createLinearGradient(102,0,270,0);
      feather.addColorStop(0,'transparent');feather.addColorStop(1,'black');
      right.globalCompositeOperation='destination-in';
      right.fillStyle=feather; right.fillRect(0,0,w,h);
      patch.drawImage(right.canvas,0,0);
    }
    for (const vertical of [true,false]) {
      const run=vertical?h:w;
      const fade=patch.createLinearGradient(0,0,vertical?0:w,vertical?h:0);
      for(const [offset,color] of [[0,'transparent'],[28/run,'black'],[1-28/run,'black'],[1,'transparent']])fade.addColorStop(offset,color);
      patch.globalCompositeOperation='destination-in';
      patch.fillStyle=fade;patch.fillRect(0,0,w,h);
    }
    g.drawImage(patch.canvas,l,top);
  }
  function makeMasks(small){
    const head=off(geo.width,geo.height), ribbon=off(geo.width,geo.height);
    function cloud(c,x,y,w,h,strength) {
      c.save();c.translate(x,y);c.scale(w,h);
      const f=c.createRadialGradient(0,0,0,0,0,1);
      f.addColorStop(0,'rgba(0,0,0,'+strength+')');
      f.addColorStop(.55,'rgba(0,0,0,'+strength*.8+')');
      f.addColorStop(1,'transparent'); c.fillStyle=f; c.fillRect(-1,-1,2,2); c.restore();
    }
    for(const [cx,cy,rx,ry] of geo.smoke)cloud(head,cx,cy,rx*1.22,ry*1.12,.98);
    for(let i=1;i<geo.ribbon.length;i++){
      const [ax,ay]=geo.ribbon[i-1], [bx,by]=geo.ribbon[i];
      for(let j=0;j<7;j++){
        const k=j/7, u=(i-1+k)/(geo.ribbon.length-1);
        cloud(ribbon,ax+(bx-ax)*k,ay+(by-ay)*k,small?55:80,(small?77:93)*(1-.45*u),.62*(1-.52*u));
      }
    }
    return {head:head.canvas,ribbon:ribbon.canvas};
  }
  function stage(img,small,masks){
    const land=off(geo.width,geo.height);
    land.drawImage(img,0,0);
    underflight(land,img,small);
    function air(mask,x0,y0,w,h){
      const p=off(w,h);
      p.drawImage(land.canvas,-x0,-y0);
      p.globalCompositeOperation='destination-in';
      p.drawImage(mask,-x0,-y0);
      return {img:p.canvas,x:x0,y:y0,w,h};
    }
    return {land:land.canvas,
      head:air(masks.head,...(small?[90,308,490,394]:[174,0,675,350])),
      trail:air(masks.ribbon,...(small?[294,367,960,232]:[450,102,1722,291]))};
  }
  // Three smoothly overlapping phases advect the painted texture. Only the
  // plume rises vertically; its spreading tail moves horizontally downwind.
  function stream(g,texture,clock,dx,dy,duration,mode){
    const {img,x:ox,y:oy,w,h}=texture;
    for(let j=0;j<3;j++){
      const z=(clock/duration+j/3)%1;
      const a=Math.sin(Math.PI*z)**2;
      if(a<.008)continue;
      g.globalAlpha=a*(mode===0 ? .78:.84);
      const q=z-.48;
      const px=ox+dx*q,py=oy+dy*q;
      if(mode===0){
        const swell=1+.105*q;
        g.drawImage(img,px-w*(swell-1)*.48,py-h*(swell-1)*.38,w*swell,h*swell);
      }else{
        const curve=Math.sin(clock*1.22+j*2)*.032;
        g.save();g.translate(px,py+h/2);
        g.transform(1,curve/5,0,1+curve,0,0);
        g.drawImage(img,0,-h/2);g.restore();
      }
    }
    g.globalAlpha=1;
  }
  // Only move translucent smoke below the skyline, never pixels from the town.
  // Cache a soft, streaked brush for each palette, shared across viewport sizes.
  function smokeBrush(light,shade){
    const w=256,h=128, g=off(w,h), pixels=g.createImageData(w,h);
    let seed=37;
    const grain=Array.from({length:4096},()=>((seed=seed*16807%2147483647)/2147483647));
    const mix=(a,b,k)=>a+(b-a)*k;
    function noise(x,y){
      const i=Math.floor(x),j=Math.floor(y),u=step(0,1,x-i),v=step(0,1,y-j);
      const row=r=>mix(grain[i+r*64],grain[i+1+r*64],u);
      return mix(row(j),row(j+1),v);
    }
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const u=i/w,v=j/h, k=4*(j*w+i);
      const bend=.13*(noise(u*5,v*3)-.5)+.05*Math.sin(u*11);
      const y=v+bend, f=.55*noise(u*6,4+y*16)+.3*noise(u*13,6+y*33)+.15*noise(u*29,7+y*48);
      const edge=1-step(.03,1,4*((u-.5)**2+(y-.5)**2));
      const shadow=step(.2,.85,y+.48*(.5-f));
      for(let c=0;c<3;c++)pixels.data[k+c]=mix(light[c],shade[c],shadow);
      pixels.data[k+3]=255*edge*step(.12,.84,f);
    }
    g.putImageData(pixels,0,0);
    return g.canvas;
  }
  const hazeDay=smokeBrush([255,224,181],[177,112,72]);
  const hazeNight=smokeBrush([183,163,163],[103,88,108]);
  function wisp(g,px,py,w,h,strength){
    if(blend<1){g.globalAlpha=strength*(1-blend);g.drawImage(hazeDay,px-w/2,py-h/2,w,h);}
    if(blend>0){g.globalAlpha=strength*blend;g.drawImage(hazeNight,px-w/2,py-h/2,w,h);}
  }
  function valleySmoke(){
    const {start,high,low,depth}=geo.valley, run=geo.width-start;
    const bend=u=>high+(low-high)*(.18*u+.82*step(.25,.94,u));
    ctx.save();
    for(let n=0;n<18;n++){
      const u=1.22*((n/18+t/51)%1);
      const downwind=step(.1,.86,u), phase=n*2.4+t*.36;
      const px=start+run*u, py=bend(u)+depth*(.09*Math.sin(phase)+.07*Math.cos(phase*2));
      const tilt=(bend(u+.04)-bend(u-.04))/(run*.08);
      const w=run*(.27+.08*downwind+.04*Math.cos(phase)),h=depth*(.83+1.15*downwind+.16*Math.sin(phase));
      const strength=step(0,.15,u)*(1-step(1.04,1.22,u))*(.58-.32*downwind);
      ctx.save();
      ctx.transform(1,tilt,0,1,px,py);
      wisp(ctx,0,0,w,h,strength);
      ctx.restore();
    }
    ctx.restore();
  }
  // The landscape crops on small screens, but the walker and station do not.
  // Connect the town to the riverbank behind the labels, then let thinner
  // strands pass in front of the walker and instrument, below the quiz.
  function riversideSmoke(crop){
    if(!mist||!shoreHeight)return;
    ctx.save();
    ctx.setTransform(layer.width/W,0,0,layer.height/H,0,0);
    mist.clearRect(0,0,shoreWidth,shoreHeight);
    const top=H-shoreHeight;
    for(let n=0;n<12;n++){
      const u=1.25*((n/12+t/32)%1), phase=2.4*n+t*.43;
      const px=u*shoreWidth, drift=shoreHeight*.09*Math.sin(phase);
      const level=inlet+(face-inlet)*step(inletU,faceU,u)+drift;
      const opacity=step(.02,.42,u)*(1-step(1.05,1.25,u));
      const width=shoreWidth*(.49+.08*Math.sin(phase*.7));
      wisp(ctx,W-shoreWidth+px,top+face+drift-H*(.08+.08*(1-u)),width,H*.4,
        opacity*(.19-.13*step(.1,.72,crop)));
      wisp(mist,px,level,width,shoreHeight*(.92+.23*Math.cos(phase)),opacity*.22);
    }
    ctx.restore();
  }
  // A handful of embers follow the updraft. Their motion is deliberately
  // local to the fire; the aircraft does not emit a contrail.
  function embers(g,night){
    const [fx,fy]=geo.fire;
    g.save();g.globalCompositeOperation='screen';
    const glow=g.createRadialGradient(fx,fy,2,fx,fy,geo.spread*.94);
    glow.addColorStop(0,'#fa6d04');glow.addColorStop(1,'rgba(240,70,0,0)');
    g.globalAlpha=(night ? .57:.37)+.085*Math.cos(12*t)+.045*Math.sin(18*t);
    g.fillStyle=glow;g.fillRect(fx-geo.spread,fy-geo.spread,geo.spread*2,geo.spread*2);
    for(let n=0;n<26;n++){
      const u=(t*(.34+.013*(n%13))+n*.381966)%1;
      const px=fx+Math.sin(n*714)*geo.spread*.58+u*u*(37+n*2)+Math.sin(n+t*3)*u*9;
      const py=fy+(px-fx)*.36-u*(65+(n*17)%96);
      g.globalAlpha=Math.sin(u*Math.PI)*.9;
      g.fillStyle=n%3===1?'#ff9033':'#ffe69a';
      g.beginPath(); g.ellipse(px,py,1.2+(n%3)*.38,2+n%3,.44,0,TAU);g.fill();
    }
    g.restore();
  }
  function renderSky(){
    const current=blend>.5?dark:blue, small=geo===geometry.small;
    // Match the square image's cover crop without moving the flight controls.
    const crop=small ? Math.max(0,W/H-1) : 0;
    const rx=layer.width/geo.width, ry=layer.height*(1+crop)/geo.height;
    ctx.setTransform(rx,0,0,ry,0,-.26*crop*layer.height);
    ctx.drawImage((blue||dark).land,0,0);
    if(blend){ctx.globalAlpha=blend;ctx.drawImage(dark.land,0,0);ctx.globalAlpha=1;}
    // During twilight fade the two paths in opposite directions.
    const fade=Math.abs(1-2*blend);
    if(fade>.02){
      ctx.save();
      if(fade<1)ctx.filter='opacity('+fade+')';
      stream(ctx,current.trail,t,small?156:216,5,5.6,1);
      stream(ctx,current.head,t,small?60:87,small?-86:-69,4.5,0);
      ctx.restore();
    }
    valleySmoke();
    riversideSmoke(crop);
    embers(ctx,blend>.5);
    if(blend>.45){
      const stars=small?[[.09,.12],[.21,.2],[.36,.132],[.65,.105],[.705,.22],[.925,.321]]:[[.405,.122],[.486,.185],[.618,.136],[.683,.224],[.797,.16],[.947,.281]];
      ctx.save();ctx.fillStyle='#fff9cc';
      for(let i=0;i<stars.length;i++){
        const xx=stars[i][0]*geo.width, yy=stars[i][1]*geo.height;
        const s=.65+3.4*(.5+.5*Math.sin(t*1.4+i*41))**6;
        ctx.globalAlpha=(blend-.45)*1.75;ctx.beginPath();
        ctx.ellipse(xx,yy,s,s*.23,0,0,TAU);ctx.ellipse(xx,yy,s*.23,s,0,0,TAU);ctx.fill();
      }
      ctx.restore();
    }
    drawSwath();
    drawTrack();
  }
  // Scenic projection, not altitude or a GPS record. Rounded turns connect
  // alternating cross-plume legs. The pop-up shows the actual plan-view idea.
  function trackY(u){
    const small=geo===geometry.small;
    const span=small ? .295 : .245;
    const phase=TAU*(u-(small ? .51 : .36))/span;
    const sweep=Math.asin(.973*Math.cos(phase))/Math.asin(.973);
    const spread=step(.06,.24,u)*(1-step(.819,1.02,u));
    const center=small ? .351 : .321+.038*(u-.18);
    return center+spread*(small ? .104 : .099)*sweep;
  }
  // A slow, illustrative pass above the flight path. Leave the sun and
  // the mobile study label clear; the satellite has no trail or steering.
  function placeSatellite(){
    const small=geo===geometry.small;
    const u=(small?.739:.823)-pass*(small?.625:.758);
    sx=u*W;
    sy=small?Math.max(21,H*(.056+.33*(u-.49)**2)):Math.max(18,H*(.071+.13*(u-.51)**2));
    opacity=paused||satelliteHeld||satellite.matches(':focus-visible')?1:
      step(0,.04,pass)*(1-step(.96,1,pass));
    satellite.style.opacity=opacity;
    satellite.style.transform='translate3d('+sx+'px,'+sy+'px,0) translate(-50%,-50%)';
  }
  // A short sweep marks the area in view, not simulated concentrations.
  function drawSwath(){
    if(reduce.matches)return;
    const sweep=(pass*5+.42)%1;
    const fade=opacity*step(0,.08,sweep)*(1-step(.3,.44,sweep));
    if(fade<.005)return;
    const small=geo===geometry.small;
    const rx=W*(small?.112:.068), ry=rx*.21;
    const y=H*(small?.617:.671);
    const middle=clamp(sx+rx*(1-4.5*sweep),rx,W-rx);
    const top=sy+sw*.144;
    ctx.save();
    ctx.setTransform(layer.width/W,0,0,layer.height/H,0,0);
    const tint=ctx.createLinearGradient(sx,top,middle,y);
    tint.addColorStop(0,'rgba(253,248,202,.025)');
    tint.addColorStop(1,blend>.5?'rgba(155,229,248,.21)':'rgba(255,249,176,.29)');
    ctx.globalAlpha=fade;
    ctx.beginPath();ctx.moveTo(sx,top);ctx.lineTo(middle-rx,y);
    ctx.ellipse(middle,y,rx,ry,0,Math.PI,0);ctx.closePath();
    ctx.fillStyle=tint;ctx.fill();
    ctx.beginPath();ctx.ellipse(middle,y,rx,ry,0,0,TAU);
    ctx.fillStyle=blend>.5?'#b8edff29':'#ffef9a31';
    ctx.strokeStyle=blend>.5?'#b0ecffc2':'#fffbcdca';
    ctx.lineWidth=1.4;ctx.fill();ctx.stroke();
    ctx.restore();
  }
  function drawTrack(){
    const small=geo===geometry.small;
    const tail=Math.max(.132,x-(small ? .51 : .445));
    const end=Math.min(x,.926);
    if(end<=tail)return;
    ctx.save();
    ctx.setTransform(layer.width/W,0,0,layer.height/H,0,0);
    ctx.lineJoin='round';ctx.lineCap='round';
    ctx.setLineDash(small?[3,5.5]:[4.5,7]);
    ctx.beginPath();
    // Keep the dashes fixed on the map while the aircraft uncovers them.
    for(let i=0; i<=340; i++){
      const u=.132+i/400;
      if(u>=end)break;
      ctx.lineTo(u*W,trackY(u)*H);
    }
    ctx.lineTo(end*W,trackY(end)*H);
    const startAlpha=Math.max(0,1-step(.88,1.05,x));
    function stroke(width,color){
      const paint=ctx.createLinearGradient(tail*W,0,end*W,0);
      paint.addColorStop(0,'transparent');
      paint.addColorStop(.4,color);
      paint.addColorStop(1,color);
      ctx.strokeStyle=paint;
      ctx.lineWidth=width;
      ctx.stroke();
    }
    ctx.globalAlpha=startAlpha;
    stroke(small?3.1:3.7,'rgba(16,54,61,.53)');
    stroke(small?1.65:2.15,'rgba(255,250,224,.98)');
    ctx.restore();
  }
  // Change aircraft off the edge of the painting, or when a visitor selects
  // the other campaign. The same illustrated track is used for both flights.
  function fly(id){
    plane.dataset.craft=id;
    craft.setAttribute('href','#'+id);
  }
  plane.addEventListener('chooseflight',event=>{
    if(event.detail===plane.dataset.craft) return;
    fly(event.detail);
    x=.435;
    if(ready)redraw();
  });
  function drawAircraft(){
    const slope=(trackY(x+.002)-trackY(x-.002))*H/(.004*W);
    const roll=.22*Math.atan(slope);
    const dx=x*W-pw*.5, dy=trackY(x)*H-pw*3/14;
    plane.style.transform='translate3d('+dx+'px,'+dy+'px,0) rotate('+roll+'rad)';
  }
  function advance(dt){
    if(!satelliteHeld&&!satellite.matches(':focus-visible'))pass=(pass+dt/47)%1;
    placeSatellite();
    if(held||plane.matches(':focus-visible')) return;
    const margin=pw/W*.5;
    x+=dt*(geo===geometry.small ? .051 : .043);
    if(x>1+margin){
      x=-margin;
      fly(plane.dataset.craft==='c130'?'dc8':'c130');
    }
  }
  // Animate as soon as one landscape is ready, even on a slow connection.
  const nightTarget=()=>Number(!!dark && (!blue || root.dataset.light==='night'));
  function tick(now){
    frame=0;
    if(!ready || !inView || document.hidden || reading() || paused){last=0;return;}
    const elapsed=now-last;
    if(!last || elapsed>=1000/45){
      const d=last?Math.min(.055,elapsed/1000):0;
      last=now; t+=d; advance(d);
      const shifting=blend!==nightTarget();
      blend+=clamp(nightTarget()-blend,-d*2.1,d*2.1);
      if(shifting || now-requestID>45){renderSky();requestID=now;}
      drawAircraft();
    }
    frame=requestAnimationFrame(tick);
  }
  function start(){
    if(ready && inView && !document.hidden && !reading() && !paused && !frame){
      last=0;frame=requestAnimationFrame(tick);
    }
  }
  function redraw(){
    if(!ready)return;
    if(paused || !inView || document.hidden || reading())blend=nightTarget();
    placeSatellite();renderSky();drawAircraft();start();
  }
  function measure(){
    if(!ready)return;
    W=scene.clientWidth;H=scene.clientHeight;
    if(!W||!H)return;
    const ratio=Math.min(window.devicePixelRatio||1.25,geo.width/W,2);
    layer.width=Math.round(W*ratio);layer.height=Math.round(H*ratio);
    if(mist){
      const {bottom,right}=scene.getBoundingClientRect();
      const person=walker.getBoundingClientRect(), tower=station.getBoundingClientRect();
      shoreWidth=W*(compact.matches ? .62 : .5);
      // Follow the inlet and the middle of the walking path as the scene resizes.
      const shoreX=box=>1-(right-box.left-box.width/2)/shoreWidth;
      inletU=shoreX(tower);
      faceU=shoreX(walker.parentElement.getBoundingClientRect());
      shoreHeight=Math.max(bottom-person.top+person.height*.3,bottom-tower.top+tower.height*.06);
      const top=bottom-shoreHeight;
      face=person.top+person.height*.25-top;
      inlet=tower.top+tower.height*.2-top;
      ground.style.width=shoreWidth+'px';
      ground.style.height=shoreHeight+'px';
      ground.width=Math.round(shoreWidth*ratio);
      ground.height=Math.round(shoreHeight*ratio);
      mist.setTransform(ground.width/shoreWidth,0,0,ground.height/shoreHeight,0,0);
    }
    pw=plane.offsetWidth;
    sw=satellite.offsetWidth;
    redraw();
  }
  function fit(){
    const small=compact.matches;
    const [dayReady,nightReady]=days.map(img=>img.complete && img.naturalWidth && (img.naturalWidth===img.naturalHeight)===small);
    if((blue || !dayReady) && (dark || !nightReady))return;
    geo=small?geometry.small:geometry.wide;
    const masks=makeMasks(small);
    if(dayReady && !blue)blue=stage(days[0],small,masks);
    if(nightReady && !dark)dark=stage(days[1],small,masks);
    if(ready){redraw();return;}
    ready=true;blend=nightTarget();
    freeze.hidden=false;plane.hidden=false;
    scene.classList.add('animated');
    measure();
    translateFlight();
  }
  function setPaused(value){
    paused=value;
    if(value && (x<0 || x>1))x=.435;
    translateFlight();
    redraw();
  }
  // Stop only the aircraft for a click; never steer it with the pointer.
  plane.addEventListener('focus',()=>{
    if(!ready||!plane.matches(':focus-visible'))return;
    const inset=pw/W*.55;
    x=clamp(x,inset,1-inset);
    redraw();
  });
  plane.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')held=true});
  plane.addEventListener('pointerdown',()=>{held=true});
  for(const event of ['pointerleave','pointercancel','pointerup']){
    plane.addEventListener(event,()=>{held=false});
  }
  satellite.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')satelliteHeld=true});
  satellite.addEventListener('pointerdown',()=>{satelliteHeld=true});
  for(const event of ['pointerleave','pointercancel','pointerup','blur']){
    satellite.addEventListener(event,()=>{satelliteHeld=false});
  }
  freeze.onclick=()=>setPaused(!paused);
  document.addEventListener('visibilitychange',()=>{held=false;redraw()});
  for(const sheet of [panel,book].filter(Boolean))sheet.addEventListener('close',()=>{held=false;satelliteHeld=false;start()});
  new MutationObserver(redraw).observe(root,{attributes:true,attributeFilter:['data-light']});
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(inView)redraw();else held=false}).observe(scene);
  new ResizeObserver(measure).observe(scene);
  reduce.addEventListener('change',e=>setPaused(e.matches));
  compact.addEventListener('change',()=>{
    ready=false;blue=dark=null;layer.width=1;plane.hidden=true;scene.classList.remove('animated');
    requestAnimationFrame(fit);
  });
  for(const img of days)img.addEventListener('load',fit);
  fit();
}
