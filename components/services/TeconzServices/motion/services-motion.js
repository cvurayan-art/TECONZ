/**
 * TECONZ Services — isolated motion layer. No routing, dependencies or global CSS.
 * Call mountServiceMotion() once. After a new panel commits, call .play(tabIndex).
 * Indices 0, 1, 2 correspond to the website, campaign and workflow panels.
 */
export function mountServiceMotion(root) {
  const silent = { play() {}, destroy() {} };
  if (!root || typeof Element === 'undefined' || !Element.prototype.animate) return silent;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const select = s => root.querySelector(s);
  const all = (el,s) => Array.from(el.querySelectorAll(s));
  const tabs = all(root,'[role="tab"]');
  const slider = select('[data-slider]');
  const steps = all(root,'[data-step]');
  const groups = { entry: new Set(), panel: new Set(), rail: new Set(), how: new Set() };
  let active = -1, disposed = false, motionLayer, seenSteps = false, seenIntro = false;
  let howObserver, artObserver, generation = 0;
  const ease = 'cubic-bezier(.18,.78,.22,1)';
  const out = 'cubic-bezier(.2,.75,.18,1)';
  const linear = 'linear';

  function run(group, el, frames, duration, delay=0, easing=ease) {
    if (!el || disposed || reduce.matches) return;
    const animation = el.animate(frames,{ duration, delay, easing, fill:'backwards' });
    groups[group].add(animation);
    animation.onfinish = animation.oncancel = () => groups[group].delete(animation);
    return animation;
  }
  function clear(group) {
    for (const a of groups[group]) a.cancel();
    groups[group].clear();
  }
  function appear(group,el,delay,dx,dy,duration=520) {
    run(group,el,[
      {opacity:0,transform:'translate3d('+dx+'px,'+dy+'px,0)'},
      {opacity:1,transform:'translate3d(0,0,0)'}
    ],duration,delay);
  }
  function box(parent, x, y, w, h, css='') {
    const e=document.createElement('span');
    e.setAttribute('aria-hidden','true');
    e.style.cssText='display:block;position:absolute;pointer-events:none;box-sizing:border-box;left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%;'+css;
    parent.appendChild(e);
    return e;
  }
  function intro() {
    if (seenIntro || reduce.matches) return;
    seenIntro=true;
    appear('entry',select('[data-question]'),0,0,16,620);
    run('entry',select('[data-accent]'),[
      {opacity:0,clipPath:'inset(0 100% 0 0)',transform:'translateY(5px)'},
      {opacity:1,clipPath:'inset(0 0 0 0)',transform:'translateY(0)'}
    ],660,135);
    appear('entry',select('[role="tablist"]'),160,0,12,510);
    appear('entry',select('[data-stage]'),245,0,18,610);
  }

  // FLIP the current on-screen pill, even during an interrupted switch.
  function position(index,animate=false) {
    const tab=tabs[index];
    if (!tab || !slider) return;
    const prev=slider.getBoundingClientRect();
    clear('rail');
    Object.assign(slider.style,{left:tab.offsetLeft+'px',top:tab.offsetTop+'px',
      width:tab.offsetWidth+'px',height:tab.offsetHeight+'px',visibility:'visible'});
    slider.parentElement.setAttribute('data-has-slider','');
    if (!animate || !prev.width) return;
    const now=slider.getBoundingClientRect();
    if (!now.width) return;
    const x=prev.left-now.left, y=prev.top-now.top;
    run('rail',slider,[
      {transform:'translate('+x+'px,'+y+'px) scaleX('+(prev.width/now.width)+')'},
      {transform:'translate('+x*.46+'px,'+y*.46+'px) scale(1.085,.95)',offset:.34},
      {transform:'translate('+-x*.014+'px,0) scale(.992,1.02)',offset:.79},
      {transform:'none'}
    ],525,0,'cubic-bezier(.32,.04,.16,1)');
  }

  // Only the original, full, uncropped project artwork is inside this element.
  function project(art,index,delay) {
    if (!art || disposed || reduce.matches) return;
    const layer=motionLayer=box(art,0,0,100,100,'overflow:hidden;border-radius:inherit;z-index:1;');
    const a=(el,frames,ms,wait,curve=out)=>run('panel',el,frames,ms,delay+wait,curve);
    const fadePulse=[{opacity:0},{opacity:1,offset:.23},{opacity:.86,offset:.66},{opacity:0}];
    let life;
    if (index===2) {
      // These coordinates belong to the 1024 × 576 WhatsApp workflow illustration.
      // Each opaque cover retracts to expose untouched pixels of the source.
      const chat=[177,234,289,344,399,453];
      const flow=[165,211,255,300,347,392,440];
      for(let n=0;n<chat.length;n++){
        const reveal=n%2===0;
        const top=(chat[n]-3)/5.76;
        const mask=box(layer,5.1,top,41.5,8.85,'background:#fefefe;opacity:0');
        a(mask,[{opacity:1,clipPath:'inset(0 0 0 0)'},{opacity:1,offset:.78},{opacity:0,clipPath:reveal?'inset(0 0 0 100%)':'inset(0 100% 0 0)'}],335,75+n*425);
        const glint=box(layer,reveal?10:6.6,top+.34,35,7.85,
          'border-radius:50px;opacity:0;box-shadow:inset 0 0 0 1.4px #13b972,0 0 7px #18c98744;background:#54ff9d14');
        a(glint,fadePulse,475,265+n*425,linear);
      }
      for(let n=0;n<flow.length;n++){
        const y=flow[n]/5.76;
        const mask=box(layer,51.4,y,44.8,7.8,'background:#fefefe;opacity:0');
        a(mask,[{opacity:1,clipPath:'inset(0 0 0 0)'},{opacity:1,offset:.65},{opacity:0,clipPath:'inset(0 100% 0 0)'}],320,180+n*364);
        const ring=box(layer,52.5,y+.38,4.3,7.55,'opacity:0;border-radius:50%;box-shadow:0 0 0 1px #006bffb3,0 0 8px #258aff65;background:#26b1ff14');
        a(ring,[{opacity:0,transform:'scale(.57)'},{opacity:1,offset:.32},{opacity:0,transform:'scale(1.55)'}],545,208+n*364,linear);
      }
      life=3140;
    } else if(index===0) {
      // Hand-drawn pointer on the LiftAXO preview only. No simulated website events.
      const cursor=box(layer,0,0,6.5,10.4,'opacity:0;filter:drop-shadow(0 3px 2px #00265a4d)');
      const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
      svg.setAttribute('viewBox','0 0 32 32');svg.style.cssText='display:block;width:100%;height:100%';
      path.setAttribute('d','M3 3 27 13 17 16 13 27Z');path.setAttribute('fill','#0755ff');
      path.setAttribute('stroke','white');path.setAttribute('stroke-width','2.2');path.setAttribute('stroke-linejoin','round');
      svg.appendChild(path);cursor.appendChild(svg);
      a(cursor,[
        {opacity:0,transform:'translate(1260%,490%) scale(.68)'},
        {opacity:1,transform:'translate(1000%,385%)',offset:.24},
        {opacity:1,transform:'translate(202%,795%)',offset:.60},
        {opacity:1,transform:'translate(202%,795%) scale(.78)',offset:.66},
        {opacity:1,transform:'translate(202%,795%) scale(1.03)',offset:.74},
        {opacity:1,transform:'translate(202%,795%)',offset:.86},
        {opacity:0,transform:'translate(275%,870%)'}
      ],2180,60,'ease-in-out');
      const hit=box(layer,3.5,79.5,18.6,7.2,'border-radius:4px;opacity:0;box-shadow:0 0 0 2px #0874ff,0 0 15px #0a61ff8c');
      a(hit,fadePulse,800,1110,linear);
      const ping=box(layer,10.75,78.45,5.8,9.3,'border-radius:50%;opacity:0;box-shadow:inset 0 0 0 1.5px #fff,0 0 0 1px #005afe');
      a(ping,[{opacity:0,transform:'scale(.1)'},{opacity:1,offset:.22},{opacity:0,transform:'scale(2.4)'}],650,1350);
      life=2300;
    } else {
      // The light follows the COB lamp and picks out its three benefits.
      const light=box(layer,14,27,63,19,'opacity:0;background:radial-gradient(ellipse,#fff 0%,#fffbc6bd 24%,#daff614a 51%,transparent 71%);mix-blend-mode:screen;transform:rotate(10deg)');
      a(light,[{opacity:0},{opacity:.99,offset:.20},{opacity:.36,offset:.38},{opacity:.87,offset:.52},{opacity:0}],1420,100,linear);
      const beam=box(layer,0,-20,39,140,'opacity:0;background:linear-gradient(90deg,transparent,#e1ffae33 28%,#fff9 55%,transparent);mix-blend-mode:screen');
      a(beam,[{opacity:0,transform:'translateX(-160%) skew(-20deg)'},{opacity:.71,offset:.52},{opacity:0,transform:'translateX(335%) skew(-20deg)'}],1150,260,'ease-in-out');
      for(let n=0;n<3;n++){
        const ring=box(layer,[1.2,34.6,65.7][n],82.7,13.7,13.7,'opacity:0;border-radius:50%;box-shadow:0 0 0 2px #eeff67,0 0 16px #bfff22');
        a(ring,[{opacity:0,transform:'scale(.6)'},{opacity:.95,offset:.36},{opacity:0,transform:'scale(1.18)'}],675,1040+285*n);
      }
      life=2380;
    }
    const timer=a(layer,[{opacity:1},{opacity:1}],life,0,linear);
    timer?.addEventListener('finish',()=>{layer.remove();if(motionLayer===layer)motionLayer=null;},{once:true});
  }

  function play(index) {
    if (disposed || !tabs[index]) return;
    const previous=active, first=previous<0;
    const token=++generation;
    active=index;
    artObserver?.disconnect();
    clear('panel'); motionLayer?.remove();
    position(index,!first && index!==previous);
    if (reduce.matches) return;
    const panel=all(root,'[role="tabpanel"]').find(p=>!p.hidden && p.getClientRects().length);
    if (!panel) return;
    const dir=(index<previous?-1:1), base=first?265:0;
    if(first)intro();
    const art=panel.querySelector('[data-art]');
    const image=art?.querySelector('img');
    if(previous!==index){
      all(panel,'[data-piece]').forEach((el,i)=>{
        appear('panel',el,base+40+i*53,first?0:dir*16,first?10:6,435);
      });
      all(panel,'[data-check]').forEach((el,i)=>{
        run('panel',el,[{transform:'scale(0) rotate(-45deg)'},{transform:'scale(1.25)',offset:.65},{transform:'none'}],430,base+245+i*62);
      });
      run('panel',panel.querySelector('[data-preview]'),[
        {opacity:0,transform:'perspective(970px) translate3d('+50*dir+'px,12px,-28px) rotateY('+dir*-9+'deg) scale(.95)'},
        {opacity:1,offset:.66,transform:'perspective(970px) translate3d('+-3*dir+'px,-1px,0) rotateY(.8deg) scale(1.008)'},
        {opacity:1,transform:'none'}
      ],760,base+32,'cubic-bezier(.17,.77,.23,1)');
    }
    if (!art || !image) return;
    const start=(delay)=>{
      if(disposed || generation!==token || reduce.matches)return;
      if(image.complete && image.naturalWidth)project(art,index,delay);
      else image.decode().then(()=>{if(!disposed && generation===token && !reduce.matches)project(art,index,80)}).catch(()=>{});
    };
    if(!('IntersectionObserver' in window))return start(base+420);
    const rect=art.getBoundingClientRect();
    if(rect.top>=-rect.height*.25 && rect.bottom<=innerHeight+rect.height*.25) start(previous===index?0:base+380);
    else {
      artObserver=new IntersectionObserver(([entry],observer)=>{
        if(entry.isIntersecting && entry.intersectionRatio>=.55){observer.disconnect();start(60)}
      },{threshold:[.55]});
      artObserver.observe(art);
    }
  }

  function revealSteps(){
    if(seenSteps || disposed || reduce.matches)return;
    seenSteps=true;
    steps.forEach((el,i)=>{
      const delay=i*280+300;
      appear('how',el,delay,0,24,670);
      run('how',el.querySelector('[data-step-icon]'),[
        {transform:['rotate(-135deg) scale(.6)','translateY(-9px) scale(.7)','translate(-6px,6px) scale(.6)'][i],opacity:0},
        {opacity:1,offset:.54,transform:['rotate(21deg) scale(1.2)','translateY(3px) scale(1.22)','translate(3px,-4px) scale(1.16)'][i]},
        {transform:'none',opacity:1}
      ],650,delay+150);
      const rule=el.querySelector('[data-rule]');
      run('how',rule,[{opacity:0,transform:'scaleX(0)'},{opacity:1,offset:.28},{opacity:1,transform:'scaleX(1)',offset:.7},{opacity:0,transform:'scaleX(1)'}],970,delay+220);
    });
    appear('how',select('[data-final]'),1090,0,10,570);
  }
  if (steps.length && 'IntersectionObserver' in window) {
    howObserver=new IntersectionObserver(([e],io)=>{
      if(e.isIntersecting && !disposed){io.disconnect();revealSteps()}
    },{threshold:.18});
    howObserver.observe(steps[0]);
  }
  const layout=()=>{if(!disposed && active>=0)position(active)};
  const ro=typeof ResizeObserver==='function'?new ResizeObserver(layout):null;
  tabs.forEach(tab=>ro?.observe(tab));
  const stop=()=>{
    generation++;artObserver?.disconnect();
    Object.keys(groups).forEach(clear);
    motionLayer?.remove();
  };
  function preference(){ if(reduce.matches){stop();layout()} }
  reduce.addEventListener?.('change',preference);
  window.addEventListener('resize',layout,{passive:true});
  return {
    play,
    destroy(){
      disposed=true;stop();howObserver?.disconnect();ro?.disconnect();
      window.removeEventListener('resize',layout);
      reduce.removeEventListener?.('change',preference);
      if(slider){slider.style.visibility='hidden';slider.parentElement?.removeAttribute('data-has-slider')}
    }
  };
}
