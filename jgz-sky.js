/* Jose GameZone • Skyline and page effects
   Add once at the very end of app.js, or load as a separate deferred script.
   Dec 18–26 Christmas, Dec 30–Jan 3 New Year, otherwise quiet gold lights.
   Uses the local calendar. Only an explicit pause preference is saved on-device. */
;(() => {
  'use strict';
  function occasion(d) {
    const m = d.getMonth() + 1, day = d.getDate();
    if ((m === 12 && day >= 30) || (m === 1 && day <= 3)) return 'newyear';
    if (m === 12 && day >= 18 && day <= 26) return 'christmas';
    return 'everyday';
  }
  function install() {
    const hero = document.querySelector('.hero');
    const search = hero?.querySelector('.search');
    if (!search || hero.querySelector('[data-jgz-sky]')) return;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.dataset.jgzSky = '';
    canvas.setAttribute('aria-hidden', 'true');
    const caption = document.createElement('div');
    const intro = document.createElement('span'), greeting = document.createElement('span');
    caption.append(intro, document.createTextNode(' '), greeting);
    for (const el of [canvas, caption]) {
      Object.assign(el.style, { position: 'absolute', pointerEvents: 'none', zIndex: '-1', userSelect: 'none' });
    }
    Object.assign(canvas.style, { left: '0', top: '0' });
    Object.assign(caption.style, {
      textAlign:'center', fontFamily:'Outfit, "Segoe UI", sans-serif', fontWeight:'900',
      whiteSpace:'nowrap', lineHeight:'1.06', color:'#ffdb89', transform:'translate(-50%, -50%)',
      textShadow:'0 2px 2px #1c072c, 0 0 14px #260a32, 0 0 5px #250739'
    });
    Object.assign(intro.style, {
      display:'block', color:'#fff8e6', textTransform:'uppercase', fontWeight:'700',
      letterSpacing:'.24em', paddingLeft:'.24em', marginBottom:'.13em'
    });
    Object.assign(greeting.style, { display:'block', letterSpacing:'-.035em' });
    hero.prepend(canvas, caption);

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const tau = Math.PI * 2;
    const limit = x => Math.max(0, Math.min(1, x));
    const gold = '#ffcf62', cream = '#fff4c3', lilac = '#ffadea';
    const sizeFor = (n, lo, hi) => Math.min(hi, Math.max(n, lo));
    const lifetime = 4.8;
    let mode, width, height, sceneX, sceneY, sceneW, sceneH, cut, captionX, captionW, narrow;
    let onScreen = true, frame = 0, timer = 0, started = 0, previous = 0, done = false;
    const x = u => sceneX + sceneW * u;
    const y = v => sceneY + sceneH * v;
    // A repeatable set of points keeps the sky stable on resize.
    let seed = 2702;
    const rand = () => ((seed = seed * 16807 % 2147483647) - 1) / 2147483646;
    const points = Array.from({length:100}, () => [rand(), rand(), rand(), rand()]);
    // A single viewport layer stays with the visitor while the banner scrolls away.
    const veil = document.createElement('canvas');
    const effects = veil.getContext('2d');
    const tools = document.querySelector('header .right');
    if (!effects || !tools) return;
    veil.dataset.jgzEffects = '';
    veil.setAttribute('aria-hidden','true');
    Object.assign(veil.style,{
      position:'fixed', left:'0', top:'0', width:'100%', height:'100%',
      pointerEvents:'none', userSelect:'none', zIndex:'5'
    });
    document.body.append(veil);
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.dataset.jgzMotion = '';
    Object.assign(toggle.style,{
      width:'44px',height:'44px',flex:'none',borderRadius:'50%',color:'#f5d28a'
    });
    tools.prepend(toggle);
    const preference = 'jgz:pause-effects';
    let paused = false;
    try { paused = localStorage.getItem(preference) === '1'; } catch {}
    let override = false;
    const quiet = () => paused || (motion.matches && !override);
    function updateToggle(){
      const label = quiet() ? 'Play animations' : 'Pause animations';
      toggle.title = label;
      toggle.setAttribute('aria-label',label);
      const mark = quiet() ? 'M13 10.5v13L23 17z' : 'M12 11h3.5v12H12zM18.5 11H22v12h-3.5z';
      toggle.innerHTML = '<svg aria-hidden="true" viewBox="0 0 34 34"><circle cx="17" cy="17" r="16" fill="#2c1b41" stroke="#9c784b"/><path fill="currentColor" d="'+mark+'"/></svg>';
      const icon = toggle.firstChild;
      icon.style.width = icon.style.height = '32px';
    }
    toggle.addEventListener('click', () => {
      paused = !quiet();
      override = !paused && motion.matches;
      try {
        if (paused) localStorage.setItem(preference,'1');
        else localStorage.removeItem(preference);
      } catch {}
      updateToggle(); sync(true);
    });
    updateToggle();
    const dialog = document.querySelector('dialog');
    const main = document.querySelector('main');
    const grid = document.querySelector('.grid');
    const pageHeader = document.querySelector('header');
    let vw=0, vh=0, first=0, last=0, runTime=0, needsLayout=true;
    let regions=[], margin=0, skyBounds, panel;
    let lastTick=0, viewportFrame=0;
    const isBusy = () => document.hidden || !!dialog?.open || search.contains(document.activeElement);
    const palette = [gold, '#ffe8a7', '#d19bff', '#ff91bb', '#f8b954', '#fae6ff'];
    const particles = Array.from({length:185}, (_,i) => {
      // Keep more of the large accents at the edges. Small pieces cross the artwork.
      const edge = i%3 === 0;
      const u = rand(), v = rand(), spin = (rand()-.5)*5;
      return {edge,u,v,spin,depth:rand(),drift:rand(),phase:rand()*tau,kind:rand()};
    });
    function dimensions(){
      const frameBox=veil.getBoundingClientRect();
      vw=frameBox.width; vh=frameBox.height;
      if (vw<=0 || vh<=0) return;
      const density=Math.min(devicePixelRatio||1, 1.65, Math.sqrt(2100000/(vw*vh)));
      const ww=Math.round(vw*density), hh=Math.round(vh*density);
      if(veil.width!==ww || veil.height!==hh){
        veil.width=ww; veil.height=hh;
        effects.setTransform(ww/vw,0,0,hh/vh,0,0);
      }
      needsLayout=true;
    }
    function measure(){
      const box = el => el.getBoundingClientRect();
      const floor = document.querySelector('header nav');
      first = Math.max(0,box(pageHeader).bottom);
      last = floor && getComputedStyle(floor).position==='fixed' ? box(floor).top : vh;
      margin = main ? box(main).left : vw*.04;
      skyBounds=box(hero); panel=box(caption);
      regions = Array.from(document.querySelectorAll(
        '.hero h1,.search,.notice,.sectionBar>*,.info,.zero,footer .wrap'
      ), box).filter(r=>r.width>1 && r.top<vh+30 && r.bottom>-30);
      if(panel.width>0) regions.push(panel);
      needsLayout=false;
    }
    // Fade out before touching a label, link, favorite, or form field.
    function strength(a,b,r) {
      let near = Math.min(b-first,last-b);
      if(near<=r) return 0;
      for(const rect of regions){
        const gap = Math.max(rect.left-a, a-rect.right, rect.top-b, b-rect.bottom);
        if (gap<=r) return 0;
        near = Math.min(near,gap);
      }
      const fade=limit((near-r)/(margin<28 && Math.min(a,vw-a)<margin ? 3 : 12));
      if (!fade) return 0;
      const edge = limit((margin+20-Math.min(a,vw-a))/24);
      const skyline = b>=skyBounds.top && b<skyBounds.bottom && (narrow || a>cut);
      return fade * (skyline ? .24 : .68+.32*edge);
    }
    function crystal(a,b,r,angle,opacity) {
      effects.save(); effects.translate(a,b); effects.rotate(angle);
      effects.strokeStyle='#fffaff'; effects.lineWidth=r>5?1.22:.94;
      effects.lineCap='round'; effects.globalAlpha=opacity; effects.beginPath();
      for(let j=0;j<6;j++){
        effects.moveTo(0,0); effects.lineTo(0,r);
        effects.moveTo(-r*.27,r*.77);effects.lineTo(0,r*.51);effects.lineTo(r*.27,r*.77);
        effects.rotate(tau/6);
      }
      effects.stroke();effects.restore();
    }
    function paper(a,b,r,turn,phase,color,opacity){
      const flip=Math.cos(phase);
      effects.save(); effects.translate(a,b); effects.rotate(turn);
      effects.globalAlpha=opacity*(.62+.38*Math.abs(flip));
      effects.fillStyle=flip>.88 ? '#fff2be' : color;
      effects.scale(.17+.83*Math.abs(flip),1);
      effects.beginPath();effects.moveTo(-.53*r,-r);
      effects.quadraticCurveTo(.06*r,-.06*r,-.52*r,.95*r);
      effects.lineTo(.34*r,r);effects.quadraticCurveTo(.88*r,0,.33*r,-.89*r);
      effects.closePath(); effects.fill();
      effects.restore();
    }
    function ember(a,b,r,color,opacity) {
      effects.globalAlpha=opacity; effects.fillStyle=color;
      effects.beginPath();effects.arc(a,b,r,0,tau);effects.fill();
      if(r>1.4){
        effects.globalAlpha=opacity*.16;
        effects.beginPath();effects.arc(a,b,r*2.2,0,tau);effects.fill();
      }
    }
    // Keep the large bursts in the open margins, away from text and cards.
    function sideShow(time, edge, position, color){
      if(margin<42) return;
      const cycle=time%8.8;
      if(cycle>2.6) return;
      const a=edge===0 ? margin*.41 : vw-margin*.41;
      const b=first+(last-first)*position;
      const radius=Math.min(70,margin*.52,(last-first)*.145);
      if(cycle<.6){
        const dy=(1-cycle/.6)**1.5*radius*2.7;
        for(let k=0;k<9;k++){
          const yp=b+dy+k*2;
          ember(a,yp,k===0?1.65:.81,color,(1-k/9)*strength(a,yp,2)*limit(cycle*8));
        }
        return;
      }
      const dt=cycle-.6, progress=1-Math.exp(-2.6*dt);
      for(let i=0;i<54;i++){
        const [u,v,w,z]=points[i+edge*11], theta=(i+u*.86)/54*tau;
        const dist=radius*(.59+v*.41)*progress;
        const px=a+Math.cos(theta)*dist, py=b+Math.sin(theta)*dist+dt*dt*radius*.22;
        const power=limit((1.34+w*.6-dt)*1.45)*strength(px,py,2);
        if(power>0) ember(px,py,.63+z*.79,i%5?color:cream,power);
      }
    }
    function paintPage(t){
      if(needsLayout) measure();
      effects.clearRect(0,0,vw,vh);
      const party=mode==='newyear', winter=mode==='christmas';
      const baseCount=(margin<28?61:42)+vw*vh/9200;
      const count=Math.min(particles.length,Math.round(baseCount*(winter?1.16:party?1:.72)));
      const spread=Math.max(1,vh+26);
      const band=sizeFor(margin*.88, 11, 154);
      for(let j=0;j<count;j++){
        const {u,v,depth,drift,spin,phase,edge,kind}=particles[j];
        const speed=(party?50:winter?19:-12)*(1+depth*1.36);
        const b=((v*spread+t*speed)%spread+spread)%spread-13;
        const turn=t*(.55+drift*.52)+phase;
        const wave=Math.sin(turn)*(party?23:14)+Math.sin(t*.36+phase)*12;
        const tight = edge && margin<28;
        const lane=tight ? margin*.48+(u-.5)*3+wave*.035 : 6+u*band+wave*Math.min(.38,band/125);
        const a=edge ? (j%2 ? vw-lane : lane) : u*vw+wave;
        const r=(tight ? .73 : edge ? 1.14 : 1)*(.68+depth*.58);
        const footprint=party && kind>=.24 ? r*5.5 : winter && kind>.685 ? r*5.25 : r*2.1;
        const power=strength(a,b,footprint);
        if(power<.02) continue;
        if(winter){
          if(kind>.685) crystal(a,b,5.1*r,phase+t*spin*.21,power*.97);
          else ember(a,b,1.58*r,j%7?'#fffaff':cream,power*(.65+depth*.32));
        } else if(party){
          if(kind<.24) ember(a,b,1.35*r,cream,power);
          else paper(a,b,r*(3.4+1.65*drift),turn+spin*t,phase+2.4*t,palette[(j*7+Math.floor(u*6))%palette.length],power);
        } else {
          const pulse=.33+.67*Math.pow(.5+.5*Math.cos(t*1.7+phase),2);
          ember(a,b,r*(1+drift*.97),j%5?gold:'#e5bcff',power*pulse*.94);
        }
      }
      if(party){
        sideShow(t,0,.54,gold);
        sideShow(t+5.7,1,.40,'#efb7ff');
      }
    }
    function floatPage(now){
      viewportFrame=0;
      if(quiet() || isBusy()) return;
      if(!lastTick || now-lastTick>=32 || needsLayout){
        if(lastTick)runTime+=Math.min(now-lastTick,100)/1000;
        lastTick=now;
        paintPage(runTime);
      }
      viewportFrame=requestAnimationFrame(floatPage);
    }
    function refreshPage(reset=false) {
      if(reset) runTime=0;
      cancelAnimationFrame(viewportFrame);
      lastTick=0;
      veil.hidden=quiet() || isBusy();
      if(veil.hidden) return;
      dimensions();
      viewportFrame=requestAnimationFrame(floatPage);
    }
    function markLayout(){needsLayout=true;}
    window.addEventListener('scroll',markLayout,{passive:true});
    window.addEventListener('resize',()=>refreshPage());
    if(window.ResizeObserver && main) new ResizeObserver(markLayout).observe(main);
    if (grid) new MutationObserver(markLayout).observe(grid,{childList:true});
    if (dialog) new MutationObserver(()=>sync()).observe(dialog,{attributes:true,attributeFilter:['open']});
    search.addEventListener('focusin',()=>sync());
    search.addEventListener('focusout',()=>queueMicrotask(()=>sync()));

    function layout() {
      const box = hero.getBoundingClientRect(), field = search.getBoundingClientRect();
      width = box.width;
      narrow = field.width > width * .75;
      height = Math.round(narrow ? field.top - box.top : box.height);
      if (width <= 0 || height <= 0) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      // Follow the same responsive skyline crop as the Game Center.
      if (narrow) {
        sceneW = width;
        sceneH = width * 496 / 1760;
        sceneX = 0;
        sceneY = width >= 520 ? 102 - width * .205 : -4;
        captionX = width * .176;
        captionW = width * .31;
        cut = 0;
      } else {
        const short = matchMedia('(max-height:520px)').matches;
        const wide = width > 1190;
        sceneH = height * (width < 720 ? 1.15 : width < 960 ? short ? 1.28 : .92 : wide ? 1.12 : 1.02);
        sceneW = sceneH * 1760 / 496;
        const shift = wide ? Math.min(width * .18,265) : width * (width < 960 ? short ? .18 : .14 : .16);
        sceneX = width < 720 ? width - sceneW : width / 2 + shift - sceneW / 2;
        sceneY = (height - sceneH) / 2;
        cut = Math.max(field.right - box.left + 8, width * .46);
        const end = Math.min(x(.398), width * .68);
        const minSpace = Math.min(width - cut - 14, 112);
        captionW = sizeFor(end - cut - 10, minSpace, 222);
        captionX = Math.max(cut + 6 + captionW / 2, end - captionW / 2 - 6);
      }
      const maxText = mode === 'christmas' ? 5.15 : 4.7;
      const textSize = Math.min(captionW / maxText, height * .365, narrow ? 36 : 43);
      caption.style.display = mode === 'everyday' || textSize < 14 ? 'none' : 'block';
      caption.style.left = captionX + 'px';
      caption.style.top = height * (narrow ? .49 : width < 720 ? .30 : .43) + 'px';
      intro.style.fontSize = Math.max(10, textSize * .49) + 'px';
      greeting.style.fontSize = textSize + 'px';
    }
    function dot(a, b, r, color, opacity) {
      ctx.globalAlpha = limit(opacity);
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(a, b, r, 0, tau); ctx.fill();
    }
    function glow(a, b, r, color, opacity) {
      const fill = ctx.createRadialGradient(a,b,0,a,b,r);
      fill.addColorStop(0, color); fill.addColorStop(1, color + '00');
      ctx.globalAlpha = limit(opacity); ctx.fillStyle = fill;
      ctx.fillRect(a-r,b-r,2*r,2*r);
    }
    function trail(a, b, endX, endY, color, opacity, weight) {
      ctx.strokeStyle = color; ctx.globalAlpha = limit(opacity); ctx.lineWidth = weight;
      ctx.beginPath(); ctx.moveTo(a,b); ctx.lineTo(endX,endY); ctx.stroke();
    }
    function shell(t, a, b, radius, hue, offset) {
      if (t < -.48 || t > 1.83) return;
      if (t < 0) {
        const k = Math.pow(-t / .48, 1.55);
        const bottom = y(.68);
        for (let j = 12; j >= 0; j--) {
          const u = k + j * .019;
          dot(a - u * radius * .19, b + u * (bottom-b), j ? .85 : 1.55, j ? hue : cream, 1-j/13);
        }
        glow(a-k*radius*.19, b+k*(bottom-b), 6, hue, .6);
        return;
      }
      const power = 1 - Math.exp(-2.45*t);
      const light = Math.exp(-t*4);
      glow(a,b,radius*.86,hue,.22*light);
      glow(a,b,radius*.25,cream,.72*light);
      dot(a,b,1.9,cream,light);
      for (let j=0; j<68; j++) {
        const [u,v,w,z] = points[(j+offset)%points.length];
        const angle = (j+u*.62) / 68 * tau + offset;
        const size = radius * (.61 + v*.43) * (j%3 ? 1 : .62);
        const vx = Math.cos(angle)*size, vy = Math.sin(angle)*size*.94;
        const endX = a + vx*power, endY = b + vy*power + t*t*radius*.21;
        const alpha = limit((1.26+w*.56-t)*1.35) * (.82+.18*Math.sin(t*14+z*32));
        const color = j%4 ? hue : cream;
        const len = .047 + .34 * Math.exp(-2.5*t);
        trail(endX - vx*len*power, endY - (vy+radius*t*t*.78)*len*power, endX, endY, color, alpha*.78, .95);
        dot(endX,endY,(.58+z*.78)*sizeFor(radius/32,.81,1.26),color,alpha);
        if (j%4===0) glow(endX,endY,3.5,hue,.49*alpha);
      }
    }
    function comet(time, startX, endX, startY, endY) {
      if (time<=0 || time>=1) return;
      const px = q => startX + (endX - startX)*q;
      const py = q => startY + (endY - startY)*q - Math.sin(q*Math.PI)*height*.06;
      const intensity = Math.sin(time*Math.PI);
      for(let i=0; i<30; i++) {
        const q = time-i*.009;
        if (q<0) break;
        const fade = intensity*(1-i/30);
        trail(px(q),py(q),px(q-.01),py(q-.01),i<5?cream:gold,fade,1.75-i*.043);
        if(i%2) dot(px(q),py(q)+points[i][1]*i*.31,.8,cream,fade*.94);
      }
      glow(px(time),py(time),9,gold,intensity*.94);
      dot(px(time),py(time),1.8,cream,intensity);
    }
    function snow(t) {
      const left = narrow ? 0 : cut, right = Math.min(width, x(.95));
      for (let j=0; j<points.length; j++) {
        const [u,v,w,z] = points[j];
        const a = left + u*(right-left) + Math.sin(z*10+t*.97)*8;
        const b = ((v + t*(.063+.104*w)) % 1)*height;
        const opacity = (.49+.48*w)*limit(b/9)*limit((height-b)/20);
        if (Math.abs(a-captionX)<captionW*.49 && Math.abs(b-height*.46)<height*.27) continue;
        if (j%13===0) {
          const r = (narrow ? 3.4 : 4.8) + z*2.1;
          for (let k=0;k<6;k++) {
            const angle = k*tau/6 + v*8 + t*.38;
            const cx = r*Math.cos(angle), cy = r*Math.sin(angle);
            trail(a,b,a+cx,b+cy,'#fffaff',opacity,1.12);
            for (const n of [-1,1]) {
              trail(a+cx*.54,b+cy*.54,a+cx*.73+n*cy*.26,b+cy*.73-n*cx*.26,'#fffaff',opacity,.88);
            }
          }
        } else dot(a,b,.52+w*1.09,j%6?'#fffaff':cream,opacity);
      }
    }
    function paint(t) {
      if (!width || height<=0) return;
      ctx.clearRect(0,0,width,height);
      ctx.save();
      ctx.beginPath(); ctx.rect(cut,0,width-cut,height); ctx.clip();
      ctx.lineCap = 'round';
      const holiday = mode !== 'everyday';
      const light = limit((lifetime-t)*1.12);
      const left = holiday ? Math.max(cut, captionX + captionW*.5) : Math.max(cut,x(.065));
      const right = Math.min(width, x(.934));
      for (let j=0;j<42;j++) {
        const [u,v,w,z] = points[j];
        const a = left+u*(right-left), b = v*(narrow ? height*.83 : height*.56);
        const bright = Math.pow(.5+.5*Math.sin(t*(2+w*3)+z*21),4);
        const alpha = (.16+bright*.84) * (holiday ? .44+.56*light : light);
        dot(a,b,.5+w*.7,j%3 ? cream : gold,alpha);
        if (bright>.32) glow(a,b,5,gold,alpha*.57);
      }
      const peak = sizeFor(y(.236),height*.24,height*.36);
      const base = Math.min(sceneH*.217, height*.335);
      if (mode === 'newyear') {
        shell(t-.38,x(.419),peak,base*1.07,gold,0);
        shell(t-.93,x(.794),height*.327,base*.89,lilac,17);
        shell(t-2.08,x(.536),height*.28,base*.79,cream,7);
        shell(t-2.82,x(.856),height*.334,base*.98,gold,23);
        shell(t-3.02,x(.418),peak,base*1.04,gold,10);
      } else if (mode === 'christmas') {
        snow(t);
      } else if (light>0) {
        comet((t-.08)/1.52, x(.80), x(.409), height*.08, peak);
        shell((t-1.61)*.88, x(.419), peak, base*.91, gold, 8);
        comet((t-2.67)/1.42,x(.55),Math.max(cut+18,x(.143)),height*.09,height*.39);
        for (let i=0;i<28;i++) {
          const angle = (i/28)*tau;
          const a=x(.4555+.0453*Math.cos(angle)), b=y(.507+.162*Math.sin(angle));
          const sparkle = Math.pow(.5+.5*Math.cos(angle-t*3.6),8) * light;
          glow(a,b,4.2,gold,sparkle*.8);
          dot(a,b,1.14,cream,sparkle);
        }
      }
      if (holiday && caption.style.display !== 'none') {
        const r = Math.max(30,captionW*.79);
        ctx.save(); ctx.translate(captionX,height*.455); ctx.scale(1,.66);
        glow(0,0,r,'#140822',.82); ctx.restore();
      }
      ctx.restore();
    }
    function animate(now) {
      frame = 0;
      if (!onScreen || isBusy() || done) return;
      if (!started) started = now;
      const elapsed = (now - started) / 1000;
      if (elapsed >= lifetime || quiet()) {
        done = true; paint(lifetime); return;
      }
      if (!previous || now-previous>=30) { paint(elapsed); previous=now; }
      frame = requestAnimationFrame(animate);
    }
    function sync(replay=false) {
      const now = new Date();
      const next = occasion(now);
      const changed = mode !== next || replay;
      if (changed) {
        mode = next; started = 0; previous = 0; done = false;
        const winter = mode === 'christmas';
        intro.textContent = mode === 'everyday' ? '' : winter ? 'Merry' : 'Happy';
        greeting.textContent = mode === 'everyday' ? '' : winter ? 'Christmas' : 'New Year!';
      }
      clearTimeout(timer);
      timer = setTimeout(() => sync(), new Date(now.getFullYear(),now.getMonth(),now.getDate()+1) - now + 100);
      cancelAnimationFrame(frame);
      refreshPage(changed);
      if (document.hidden) return;
      layout();
      previous = 0;
      if (quiet()) done = true;
      if (done) paint(lifetime);
      else if(onScreen && !isBusy()) frame = requestAnimationFrame(animate);
    }
    sync();
    if (window.IntersectionObserver) {
      new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting; sync();
      }).observe(hero);
    }
    if (window.ResizeObserver) {
      new ResizeObserver(() => sync()).observe(hero);
    } else window.addEventListener('resize', () => sync());
    document.addEventListener('visibilitychange', () => sync());
    window.addEventListener('pageshow', () => sync());
    motion.addEventListener?.('change', () => { override=false; updateToggle(); sync(true); });
    document.querySelector('.brand')?.addEventListener('click', () => sync(true));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, {once:true});
  else install();
})();
