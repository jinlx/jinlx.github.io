const fieldArt=(()=>{
  const ink="#173e40", cream="#fff6dc", sun="#ffba4c", sea="#358379", red="#cc5429";
  const pine=(x,y,h,c)=>`<g transform="translate(${x} ${y}) scale(${h/70})" fill="${c}">
    <path d="M-2 0v-16h4V0Z" fill="${ink}"/>
    <path d="M0-70-9-48l5-2-11 18 7-2-13 23 14-3 8 3 19-2-12-19 6 2-10-22 5 4Z"/>
    <path d="m0-51-1 42m0-11-8-4m9-7 7-5" stroke="${ink}" opacity=".7" stroke-width="1.6" fill="none"/>
    </g>`;
  const sunDisc=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${sun}"/><g stroke="#d98b30" stroke-width="2.5">
    ${Array.from({length:14},(_,i)=>`<path transform="translate(${x} ${y}) rotate(${360*i/14})" d="M0 ${-r-6}v-7"/>`).join("")}
  </g>`;
  const mountains=`
    <path fill="#afc9bd" d="M7 161 51 114 71 123 95 98 145 139 174 122 190 124 247 80 269 100 285 94 351 145 345 189 16 187Z"/>
    <path fill="#7baba5" d="M7 165 95 98 86 121 93 117 80 142 113 127 153 155 199 123 247 80 238 111 228 113 214 146 274 111 282 115 285 94 351 145 338 188 23 186Z"/>
    <path fill="${cream}" d="M70 118 95 98 117 116 99 110 95 117 91 110ZM211 109 247 80 269 100 253 95 253 102 244 97 230 112 234 99Z"/>
    <path d="M6 158 51 114 71 123 95 98 145 139 174 122 190 124 247 80 269 100 285 94 349 143" stroke="${ink}" stroke-width="1.7" fill="none"/>
    <path d="M12 165Q47 124 119 151T232 149Q301 118 352 152L340 183Q206 210 20 184Z" fill="#599083"/>
    <path d="M10 162Q55 130 138 158T270 142Q301 134 350 153" stroke="${ink}" stroke-width="2" fill="none"/>
    <path d="M12 165Q62 155 141 174T346 158L337 184Q184 211 22 184Z" fill="#d4b56b"/>
    <path d="M22 184Q171 211 337 184M49 193l63 7m123-2 61-5" stroke="${ink}" stroke-width="2" fill="none"/>
    ${pine(25,184,49,sea)}${pine(46,187,68,ink)}${pine(63,190,39,"#56825a")}${pine(323,184,55,ink)}${pine(339,183,40,sea)}`;
  const house=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" stroke="${ink}" stroke-width="2.1">
    <path fill="${cream}" d="M-21 0v-26L0-43l20 17V0Z"/><path fill="#d7ab70" d="M20 0v-26h28V0Z"/>
    <path fill="${red}" d="M-26-23 0-48h27l26 25H19L0-40Z"/>
    <path stroke-width="1.8" fill="${ink}" d="M-6 0v-14h10V0Zm34-10v-8h8v8Z"/>
    <path d="M-10-19h7v-7h-7z" fill="${sun}"/></g>`;
  const plume=`<g>
    <path d="M89 152Q55 134 78 111Q61 82 96 74Q91 54 120 53Q137 29 167 46Q183 24 222 43Q260 35 285 58L346 65Q319 94 272 83T199 100Q153 105 128 121T89 152" fill="#e9ad71" opacity=".9"/>
    <path d="M78 111Q61 82 96 74Q90 54 120 53Q137 29 167 46Q183 24 222 43Q260 35 285 58M118 75q12-15 33-8M171 57q14-15 36-6" fill="none" stroke="#99472d" stroke-width="2"/>
    <path fill="#c87546" opacity=".78" d="M88 151Q66 114 100 98Q115 71 148 83Q158 63 198 72Q227 56 248 69Q190 81 181 91Q93 116 88 151"/>
    <path fill="#ec5820" stroke="#733520" stroke-width="2" d="M70 184Q56 165 77 139L81 155Q97 131 91 110Q118 127 109 161L125 144Q146 192 102 192Z"/>
    <path fill="#ffcf53" d="M82 186q-9-15 10-29l-1 13 14-19q3 17 0 21l12-8q6 30-35 22"/>
  </g>`;
  const plane=`<use href="#c130" x="120" y="1" width="139" height="60" transform="rotate(-4 190 31)"/>
    <use href="#dc8" x="183" y="47" width="155" height="66" transform="rotate(-4 255 80)"/>`;
  function dial(x,y,r,kind){
    const chemical=kind==="chemical", mystery=kind==="unknown";
    return `<g transform="translate(${x} ${y}) scale(${r/64})" stroke="${ink}" stroke-width="2.3">
      <path fill="${sun}" d="M-5-65v-10h-6v-6h22v6H5v10"/>
      <circle cy="3" r="64" fill="${ink}"/><circle r="64" fill="${chemical||mystery?sun:"#76b4a6"}"/>
      <circle r="57" fill="${cream}"/>
      ${Array.from({length:12},(_,i)=>`<path transform="rotate(${30*i})" d="M0-51v${i%3?5:9}" stroke-width="${i%3?2:3.5}"/>`).join("")}
      ${mystery?`<text y="20" font-family="Fraunces, Georgia, serif" font-size="64" text-anchor="middle" fill="${ink}" stroke="none">?</text>`:
      chemical?`<g class="chemical-hand"><path d="M0 0H41A41 41 0 0 1 35.507 20.5Z" stroke="none" fill="${sun}"/>
      <path d="M0-40A40 40 0 0 1 40 0" fill="none" stroke="${red}" stroke-width="5" class="trace" pathLength="1"/>
      <path d="M45 0A45 45 0 0 1 38.97 22.5" fill="none" stroke="${red}" stroke-width="8"/>
      <path d="M41 0H0L35.507 20.5" fill="none" stroke="${red}" stroke-width="2.6"/></g> `:
      `<path d="M0-40A40 40 0 0 1 20-34.64" class="trace" pathLength="1" stroke="${sea}" stroke-width="7" fill="none"/>
      <path d="M0-39V0" fill="none" stroke-width="4.7"/><path class="hour-hand" d="M0 0L15-26" fill="none" stroke-width="4.7"/>`}
      ${mystery?"":`<circle r="4" fill="${red}"/>`}</g>`;
  }
  // Locations provide context, not calculated plume trajectories or individual fire perimeters.
  function transportMap(t){
    const flame=(x,y)=>`<g transform="translate(${x} ${y})">
      <path fill="#eb592c" stroke="#87371c" stroke-width="1.6" d="M0 8C-11 8-13 1-8-8l3 4q3-6 2-13 9 6 8 14l4-5C13 3 8 8 0 8Z"/>
      <path fill="#ffd450" d="M-4 6q-3-4 2-10l1 4 4-5Q8 6-4 6"/>
      </g>`;
    const paths=['M65 166Q73 103 146 82T204 49','M76 98Q113 44 204 49','M183 103Q218 87 204 49'];
    return `<svg viewBox="0 0 360 224" stroke-linecap="round" stroke-linejoin="round" font-family="DM, sans-serif">
      <rect x="3" y="4" width="354" height="216" rx="13" fill="#acd9d2"/>
      <path fill="#f0e9cd" d="M22 4h322q13 0 13 13v190q0 13-13 13H69l-8-20-13-7-13-27 5-16-9-13 2-13 11-40-3-18-12-9 1-13-8-8V25l18 8 6-13 6-16Z"/>
      <path d="M52 4h292q13 0 13 13v74h-84l-25 7-11-6-15 8-4-9-9-3-14-27-12 6 1-11-12-9-9-22-2 25-7 12 9 12-11 24 4 41H32l1-15 11-40-3-18-12-9 1-13-8-8V25l18 8 6-13Z" fill="#cedbb4" opacity=".84"/>
      <g fill="none" stroke="#798b78" stroke-width="1.6">
        <path d="M37 140h183V91M42 65l21-1 20 9 29-5h42l9 6-11 24 4 42M165 4l-2 21-2 25-7 12M163 25l9 22 12 9-1 11 12-6 14 27 9 3 4 9 15-8 11 6 25-7h84M98 140v39l42 40M272 91v49h-52v79M272 140v26h85M220 166h52"/>
        <path d="M52 4l-6 16-6 13-18-8v11l8 8-1 13 12 9 3 18-11 40-2 13 9 13-5 16 13 27 13 7 8 20" stroke="#387d77" stroke-width="2"/>
      </g>
      ${paths.map(d=>`<path d="${d}" stroke="#d5874a" opacity=".32" stroke-width="13" fill="none"/><path d="${d}" fill="none" stroke="#934929" stroke-width="2.6" stroke-dasharray="5 6"/>`).join("")}
      ${flame(65,166)}${flame(76,98)}${flame(183,103)}
      <circle cx="204" cy="49" r="10" fill="#fff9e4" stroke="${ink}" stroke-width="2"/>
      <circle cx="204" cy="49" r="6" fill="#116658"/>
      <g class="map-labels" font-weight="700" font-size="16.5" fill="${ink}" paint-order="stroke" stroke="#f4edcf" stroke-width="4">
        <text x="221" y="47" font-size="19">${t("Missoula","米苏拉")}</text>
        <text x="222" y="68">${t("Montana","蒙大拿州")}</text>
        <text x="48" y="128">${t("Oregon","俄勒冈州")}</text>
        <text x="37" y="195">${t("California","加州")}</text>
        <text x="186" text-anchor="middle" y="132">${t("Idaho","爱达荷州")}</text>
      </g>
      <g class="map-north" transform="translate(320 173)" fill="${ink}">
        <path d="M0-11 7 12 0 7-7 12Z"/><text y="-17" text-anchor="middle" font-size="15" font-weight="700">${t("N","北")}</text>
      </g>
    </svg>`;
  }
  // Keep the same particle and gas symbols in the quiz sketch and both charts.
  function smokeSample(gases){
    const marks=gases?
      [[-22,-17,25],[10,-28,-35],[15,17,25],[-17,20,-43],[0,-3,140]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><circle r="8" fill="${sea}"/><circle cx="12" r="6" fill="#8fcab5"/></g>`):
      [[-17,-27,8],[10,-11,14],[-22,6,9],[22,18,8],[-7,27,5],[29,-23,4],[-31,-12,3],[2,11,4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${red}"/>`);
    return `<g stroke="${ink}" stroke-width="2.6"><circle r="48" fill="${cream}"/>${marks.join("")}</g>`;
  }
  function sketch(id,t=en=>en){
    if(id==="transport")return transportMap(t);
    const scenes={
      emissions:`${sunDisc(285,50,22)}${mountains}${plume}${plane}`,
      age:`${sunDisc(181,47,21)}${mountains}
      <path d="M18 74q18-20 57-4t95 13m6 23q50-27 92-20t78-22" stroke="#cf894b" stroke-width="6" opacity=".75" fill="none"/>
      ${dial(96,116,68,"hour")}${dial(263,116,68,"unknown")}`,
      health:`${mountains}${house(95,174,.7)}${house(256,183,.79)}
      <g stroke="${ink}" stroke-width="2.6">
        <path d="M70 72Q160 44 203 74T332 76M38 92Q107 57 194 93T325 92" stroke="#ba663d" opacity=".65" fill="none"/>
        <g transform="translate(86 71)">${smokeSample(false)}</g>
        <g transform="translate(276 71)">${smokeSample(true)}</g>
        <path d="M126 95l33 25m73-25-29 25" stroke-dasharray="4 6" fill="none"/>
      </g>
      <use href="#hiker" transform="translate(147 100) scale(1.1)"/>`
    };
    return `<svg viewBox="0 0 360 224" stroke-linecap="round" stroke-linejoin="round">${scenes[id]}</svg>`;
  }

  // Plots use published ranges and qualitative trends, not interpolated samples.
  function emissions(other,t){
    if(other)return `<dl class="rerun">
        <dt>${t("CO, propane, benzene and toluene","一氧化碳、丙烷、苯和甲苯")}</dt>
        <dd>${t("Closer to aircraft measurements","更接近飞机实测值")}</dd>
        <dt>${t("Formaldehyde, formic acid and acetic acid","甲醛、甲酸和乙酸")}</dt>
        <dd>${t("Still too low","仍然偏低")}</dd>
      </dl>
      <small>${t("Model test: we tripled fire emissions in the GFAS inventory.","模拟试验：把 GFAS 清单里的野火排放量调到三倍。")}</small>`;
    return `<div class="gas-list">${t("CO, propane, benzene and toluene","一氧化碳、丙烷、苯和甲苯")}</div>
      <div class="emission-scale">
        <div><span>${t("Modeled concentration increase","模型算出的浓度增幅")}</span><b>1×</b></div>
        <div><span>${t("Increase measured by aircraft","飞机测到的浓度增幅")}</span><b>≈ 3–7×</b></div>
      </div>
      <small>${t("Four examples · GEOS-Chem with GFAS. Increases are relative to conditions with little or no smoke.","以 GEOS-Chem 使用 GFAS 清单的模拟为例。图中比较的是这四种气体的浓度比少烟或无烟时高出多少。")}</small>`;
  }
  function age(showRates,t){
    if(showRates)return `<div class="rate-key">${t("Net ozone formation: fastest ÷ slowest","臭氧净生成速度：最快 ÷ 最慢")}</div>
      <div class="spread"><span>${t("By time in the air","按实际时间比较")}</span><b>≈ 4×</b></div>
      <div class="spread narrow"><span>${t("By chemical age","按化学年龄比较")}</span><b>≈ 2×</b></div>
      <small>${t("Five plumes · First 5 hours after emission. We used CO to account for smoke dilution.","五股烟 · 离开火场后的头 5 小时。用一氧化碳校正烟雾稀释的影响。")}</small>`;
    const clock=(kind,label,value)=>`<div>
      <svg viewBox="0 0 164 164" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dial(82,91,66,kind)}</svg>
      <span>${label}</span><b>${value}</b></div>`;
    return `<div class="clocks">
      ${clock("hour",t("Time in the air","实际时间"),t("1 hour","1 小时"))}
      ${clock("chemical",t("Chemical age","化学年龄"),t("≈ 3–4 hours","约 3–4 小时"))}</div>
      <small>${t("Plume centers · First two hours after emission","烟团中心 · 离开火场后的头两个小时")}</small>`;
  }
  function sunlight(t){
    // Same valley and sun on both sides. Only the smoke and light change.
    const valley=thick=>`<div class="sun-panel">
      <strong>${thick?t("Heavy smoke","烟较浓"):t("Light smoke","烟较淡")}</strong>
      <svg viewBox="0 0 168 126" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
        <rect width="168" height="126" rx="10" fill="${thick?"#d1b79b":"#b6dede"}"/>
        ${sunDisc(84,25,12)}
        <path fill="#699891" d="M0 94L26 71L49 85L112 65L137 75L168 57V126H0Z"/>
        <path fill="#467873" d="M0 81L39 73L103 98L136 83L168 75V126H0Z"/>
        <path fill="#afbb74" d="M0 102Q56 91 87 100T168 98V126H0Z"/>
        <g fill="#fff4a0" opacity="${thick ? .16 : .85}">
          <path d="M79 38L36 109L16 110Z M83 39L75 110L58 110Z M86 39L116 110L99 110Z M89 38L155 110L135 110Z"/>
        </g>
        ${house(77,115,.62)}${pine(18,118,45,ink)}${pine(39,119,31,sea)}${pine(146,116,42,ink)}${pine(130,119,30,sea)}
        <g opacity="${thick ? .96 : .34}">
          <path fill="#d19865" d="M0 49Q10 52 20 43Q32 35 49 43Q63 47 77 40Q99 32 123 45Q139 51 168 39V58Q126 70 78 56T0 62Z"/>
          <path fill="#965e47" d="M0 53Q22 43 41 48T83 47Q110 41 126 49T168 46V54Q141 61 117 55T68 55Q29 49 0 58Z"/>
        </g>
        ${thick?`<path fill="#af7452" d="M0 60Q20 51 50 60T97 57T168 59V74Q142 68 105 73T43 68T0 77Z"/><rect width="168" y="56" height="70" fill="#965a46" opacity=".24"/>`:""}
      </svg>
      <span>${thick?t("Less sunlight","阳光更弱"):t("More sunlight","阳光更强")}</span></div>`;
    return `<div class="sun-compare">${valley(false)}${valley(true)}</div>
      <small>${t("Illustration · Sunlight reaching the ground","示意图 · 照到地面的阳光")}</small>`;
  }
  // A schematic of the three smoothed trends in Jin et al. (2026), Fig. 6B.
  // Horizontal position represents daytime PM2.5, not time. The GEOS-Chem
  // trend stops earlier, as in the paper. No individual days are reconstructed.
  function ozone(showLight,t){
    if(showLight)return sunlight(t);
    const description=t("Each day is compared by its daytime average particle level. Ozone generally rose with particle levels in light smoke but leveled off or fell in heavy smoke. Both models predicted higher ozone on the smokiest days.","横轴按各天白天的细颗粒物平均浓度从低到高排列。烟较淡的日子里，细颗粒物越多，实测臭氧浓度往往越高。烟很浓时，臭氧浓度持平或下降。两套模型却都预测臭氧浓度会继续升高。");
    return `<div class="axis-label">${t("Highest 8-hour average ozone each day","每日最高 8 小时平均臭氧浓度")}</div>
      <div class="legend-lines"><span>${t("Measured","实测")}</span><span>GEOS-Chem</span><span>AIRPACT</span></div>
      <svg viewBox="0 0 330 124" class="ozone" role="img" aria-label="${description}" fill="none" preserveAspectRatio="none">
        <path d="M10 6V114H322" stroke="currentColor" stroke-width="1.6"/>
        <path d="M11 30H322M11 58H322M11 86H322" stroke="var(--line)" stroke-dasharray="4 5"/>
        <g stroke-width="3.6" stroke-linejoin="round">
          <path stroke="var(--accent)" stroke-dasharray="9 4" d="M13 78Q27 45 45 45Q65 48 80 46T115 41Q166 31 228 15"/>
          <path stroke="var(--forecast)" stroke-linecap="round" stroke-dasharray="1 6" d="M13 79Q33 73 64 73Q82 73 95 51Q110 61 126 66L181 38Q213 20 249 15L316 6"/>
          <path stroke="var(--water)" stroke-width="4.3" stroke-linecap="round" d="M13 90Q20 102 35 95Q55 75 78 84Q118 98 144 101Q215 97 319 86"/>
        </g>
      </svg>
      <div class="endlabels"><span>${t("Lighter smoke","烟较淡")}</span><span>${t("Heavier smoke","烟较浓")}</span></div>
      <small>${t("Daytime average PM₂.₅ · Simplified trend across days in September 2020","白天 PM₂.₅ 平均浓度 · 2020 年 9 月各日数据的趋势示意图")}</small>`;
  }
  function health(showCancer,t){
    // Jin et al. (2026), Fig. 7A and B: shares of two separate screening measures.
    const particles=showCancer?90:12;
    const gases=100-particles;
    const label=showCancer?t("Extra lifetime cancer risk","烟雾带来的额外终生患癌风险"):t("Chronic noncancer hazard index","慢性非致癌危害指数");
    const note=showCancer
      ? t("High-end estimate · A smoke season like 2020’s every year for 70 years","风险上限估算 · 假设连续 70 年都遇上 2020 年那样的烟季")
      : t("Based on annual average smoke exposure","按全年平均暴露水平估算");
    return `<div class="axis-label">${label}</div><div class="shares">
      <svg viewBox="0 0 140 140" aria-hidden="true" fill="none" stroke-width="14">
        <circle cx="70" cy="70" r="61" stroke="var(--water)"/>
        <circle cx="70" cy="70" r="61" pathLength="100" stroke="var(--accent)" stroke-dasharray="${particles} ${gases}" transform="rotate(-90 70 70)"/>
        <g transform="translate(70 70)">${smokeSample(!showCancer)}</g>
      </svg>
      <dl>
        <div><dt>${t("Fine particles","细颗粒物")}</dt><dd>${particles}%</dd></div>
        <div><dt>${t("Hazardous gases","有害气体")}</dt><dd>${gases}%</dd></div>
      </dl></div>
      <small>${note}</small>`;
  }
  const charts={emissions,age,transport:ozone,health};
  function spotlight(id){
    return id==="age"?`<svg viewBox="0 0 162 96" stroke-linecap="round" stroke-linejoin="round">
      ${dial(42,54,38,"hour")}${dial(119,54,38,"chemical")}</svg>`:"";
  }
  return {sketch,spotlight,plot:(id,other,t)=>charts[id](other,t)};
})();
// One guide, available from either the scene or the row of resource names.
