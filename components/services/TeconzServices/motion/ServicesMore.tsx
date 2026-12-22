'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { TouchEvent } from 'react';
import { SERVICES_CAROUSEL_SRCSETS } from '@/data/portfolio/thumbVariants';

export type GoalIndex = 0 | 1 | 2;
export type ThreeStrings = readonly [string, string, string];

const projects = [
  { title: 'Present Panic', type: 'E-commerce', label: 'presentpanic.com',
    description: 'A Christmas storefront gives shoppers two ways to start. They can browse gift categories or use the gift finder for ideas.',
    alt: 'Present Panic Christmas storefront with gift finder and shopping categories',
    width:1903, height:1062 },
  { title: 'LiftAXO', type: 'Ad creative', label: 'LiftAXO',
    description: 'A phone on the gym floor tells the story in one frame. The magnetic bag gives it a safer spot, right on the equipment.',
    alt: 'LiftAXO magnetic gym bag ad showing a phone beside a dumbbell',
    width:976, height:1220 },
  { title: 'VoltaBeam', type: 'Product website', label:'voltabeam.com',
    description: 'A work light under a car bonnet shows how the magnet holds it in place. Shoppers can see the benefit before reading a single spec.',
    alt: 'VoltaBeam website showing a magnetic work light beneath a car bonnet',
    width:1280, height:800 }
] as const;
const faq = [
  ['Can you improve my existing website?', 'Yes. Send us the URL and the step you want to improve, such as finding a product or completing checkout. We can focus on that part and keep the pages that already work.'],
  ['Can I combine services in one project?', 'Yes. For example, a store launch can include a landing page, ad creative and WhatsApp order updates. Tell us your main goal and which pieces you already have.'],
  ['What affects the price and timeline?', 'The number of pages or workflows, the tools we need to connect and the content you already have all affect the quote. Share your deadline and budget range so we can suggest a realistic first version.'],
  ['Can my team review AI replies before they go out?', 'Yes. An assistant can draft a reply and wait for a team member to edit, approve or reject it. We can also flag specific requests for manual review.'],
  ['What do you need from me to get started?', 'A goal, a link or example, and any timing constraints are enough for a first conversation. Use the brief builder below to put your request into words.']
];
const goals = [
  {label:'Launch a website', intro:'launch a website', items:['Landing page','Online store','Checkout review'], requests:['a landing page','an online store','a checkout review']},
  {label:'Grow my sales', intro:'grow sales', items:['Ad creative','Campaign testing','Search visibility'], requests:['new ad creative','campaign testing','better search visibility']},
  {label:'Automate work', intro:'reduce manual work', items:['WhatsApp orders','AI reply drafts','Team dashboard'], requests:['WhatsApp order automation','AI-assisted reply drafts','a team dashboard']}
] as const;
const paths = {
  up:'M5 19 19 5M6 5h13v13', arrow:'M4 12h16m-7-7 7 7-7 7',
  back:'M20 12H4m7-7-7 7 7 7', plus:'M12 4v16M4 12h16',
  zoom:'M21 8V3h-5M3 16v5h5M21 3l-7 7M3 21l7-7',
  copy:'M9 9h12v12H9zM15 6V3H3v12h3', done:'M4 12l5 5L20 6',
  down:'m6 9 6 6 6-6', plane:'M3 10 21 3l-7 18-3-8zM11 13 21 3',
  close:'M5 5l14 14M19 5 5 19', email:'M2 5h20v14H2z M2 6l10 7 10-7'
};
function Icon({name}:{name:keyof typeof paths}){
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
function animateOnce(el:Element|null,frames:Keyframe[],duration=550,delay=0){
  if(!el?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  return el.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.2,.76,.2,1)'});
}
function useReveal(){
  const ref=useRef<HTMLElement>(null);
  useEffect(()=>{
    const item=ref.current;
    if (!item || !('IntersectionObserver' in window)) return;
    let a:Animation|undefined;
    const obs=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return;
      obs.disconnect();
      a=animateOnce(item,[{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],580);
    },{threshold:0.08});
    obs.observe(item);
    return ()=>{obs.disconnect();a?.cancel()};
  },[]);
  return ref;
}

// Each screenshot is an original project asset. The frame never crops its content.
export function SelectedWork({images,workHref='/work'}:{images:ThreeStrings;workHref?:string}){
  const [index,setIndex]=useState(0);
  const [lightboxOpen,setLightboxOpen]=useState(false);
  const [lightboxSrc,setLightboxSrc]=useState<string|null>(null);
  const section=useReveal();
  const dialogue=useRef<HTMLDialogElement>(null);
  const direction=useRef(1);
  const start=useRef<[number,number]|null>(null);
  const swiped=useRef(false);
  function openLightbox(){
    const visibleImg=section.current?.querySelector<HTMLImageElement>('[data-story-slide]:not([hidden]) .tcm-frame img');
    const previewSrc=visibleImg?.currentSrc||images[index];
    setLightboxSrc(previewSrc);
    setLightboxOpen(true);
    dialogue.current?.showModal();
  }
  useEffect(()=>{
    if(!lightboxOpen) return;
    const targetSrc=images[index];
    let cancelled=false;
    const loader=new window.Image();
    loader.src=targetSrc;
    const commit=()=>{
      if(!cancelled) setLightboxSrc(targetSrc);
    };
    if(typeof loader.decode==='function'){
      loader.decode().then(commit,()=>{
        if(loader.complete && loader.naturalWidth>0) commit();
      });
    }else if(loader.complete && loader.naturalWidth>0){
      commit();
    }else{
      loader.onload=commit;
    }
    return ()=>{cancelled=true};
  },[lightboxOpen,index,images]);
  function go(n:number,dir?:number){
    direction.current=dir??(n>index?1:-1);
    setIndex((n+projects.length)%projects.length);
  }
  function onEnd(e:TouchEvent){
    const point=start.current;
    start.current=null;
    if(!point || !e.changedTouches[0])return;
    const dx=e.changedTouches[0].clientX-point[0],dy=e.changedTouches[0].clientY-point[1];
    if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5){
      swiped.current=true;
      const step=dx<0?1:-1;
      go(index+step,step);
    }
  }
  useEffect(()=>{
    const slide=section.current?.querySelector('[data-story-slide]:not([hidden])');
    if(!slide)return;
    const d=direction.current;
    const a=animateOnce(slide.querySelector('.tcm-text'),[{opacity:0,transform:'translateX('+d*14+'px)'},{opacity:1,transform:'none'}],460);
    const b=animateOnce(slide.querySelector('.tcm-frame'),[{opacity:0,transform:'translateX('+d*36+'px) scale(.952)'},{opacity:1,transform:'none'}],635);
    return ()=>{a?.cancel();b?.cancel()};
  },[index,section]);
  const current=projects[index];
  return <section ref={section} className="tcm tcm-projects" data-stories="" aria-label="Selected work" aria-roledescription="carousel">
    <div className="tcm-heading">
      <div><span className="tcm-label">Selected work</span><h2>Projects in focus.</h2></div>
      <Link className="tcm-link" href={workHref}>All projects <Icon name="up"/></Link>
    </div>
    <div className="tcm-deck" onTouchStart={e=>{swiped.current=false;const p=e.touches[0];start.current=e.touches.length===1?[p.clientX,p.clientY]:null}}
         onTouchCancel={()=>{start.current=null}} onTouchEnd={onEnd}
         onKeyDown={e=>{if(e.target instanceof HTMLElement && e.target.closest('dialog'))return;
           if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault(); const dir=e.key==='ArrowLeft'?-1:1; go(index+dir,dir);}}}>
      <div aria-live="polite" aria-atomic="true">
        {projects.map((project,i)=><article key={project.title} className="tcm-story" data-story-slide="" hidden={i!==index} aria-label={String(i+1)+' of 3'}>
          <div className="tcm-text">
            <span className="tcm-label">{project.type}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <button type="button" className="tcm-image-link" onClick={openLightbox}>View full image <Icon name="zoom"/></button>
          </div>
          <div className="tcm-holder"><button type="button" className={'tcm-frame '+(i===1?'tcm-poster':'')} aria-label={'Enlarge '+project.title}
            onPointerDown={()=>{swiped.current=false}} onClick={e=>{if(e.detail && swiped.current){swiped.current=false;return} openLightbox()}}>
            {i!==1&&<span aria-hidden="true" className="tcm-bar"><i/><i/><i/><span>{project.label}</span></span>}
            <img src={images[i]} srcSet={SERVICES_CAROUSEL_SRCSETS[images[i]]} sizes={SERVICES_CAROUSEL_SRCSETS[images[i]] ? '(max-width: 760px) calc(100vw - 48px), 560px' : undefined} width={project.width} height={project.height} loading="eager" decoding="sync" draggable={false} alt={project.alt}/>
          </button></div>
        </article>)}
      </div>
      <div className="tcm-controls">
        <button type="button" data-story-prev="" className="tcm-circle" aria-label="Previous project" onClick={()=>go(index-1,-1)}><Icon name="back"/></button>
        <button type="button" data-story-next="" className="tcm-circle" aria-label="Next project" onClick={()=>go(index+1,1)}><Icon name="arrow"/></button>
        <div className="tcm-picks">{projects.map((p,i)=><button type="button" data-story-pick="" aria-pressed={i===index} key={p.title} aria-label={'Show '+p.title} onClick={()=>go(i)}/>)}</div>
      </div>
    </div>
    <dialog ref={dialogue} className="tcm-lightbox" aria-label={current.title} onClose={()=>{setLightboxOpen(false);setLightboxSrc(null)}} onClick={e=>{if(e.currentTarget===e.target) dialogue.current?.close()}}>
      <div><strong>{current.title}</strong><button type="button" aria-label="Close project image" onClick={()=>dialogue.current?.close()}><Icon name="close"/></button></div>
      {lightboxOpen && lightboxSrc ? <img src={lightboxSrc} alt={current.alt} decoding="async"/> : null}
    </dialog>
  </section>;
}

export function ServiceQuestions({email='contact@teconz.com'}:{email?:string}){
  const section=useReveal();
  return <section ref={section} className="tcm tcm-faq" data-faq="" aria-labelledby="tc-questions">
    <div><span className="tcm-label">Common questions</span><h2 id="tc-questions">Before we start.</h2>
      <a className="tcm-link" href={'mailto:'+email}><Icon name="email"/>Email the team</a>
    </div>
    <div className="tcm-rows">{faq.map(([question,answer])=><details key={question}
      onToggle={e=>{if(e.currentTarget.open) animateOnce(e.currentTarget.querySelector('p'),[{opacity:0,transform:'translateY(-5px)'},{opacity:1,transform:'none'}],310)}}>
      <summary>{question}<Icon name="plus"/></summary><p>{answer}</p>
    </details>)}</div>
  </section>;
}

type BriefProps = {
  active:GoalIndex;
  onChange:(goal:GoalIndex)=>void;
  contactHrefs:ThreeStrings;
};
export function ProjectBrief({active,onChange,contactHrefs}:BriefProps){
  const section=useReveal();
  const [choices,setChoices]=useState([[true,false,false],[true,false,false],[true,false,false]]);
  const [copyState,setCopyState]=useState<{status:'copied'|'select';message:string}|null>(null);
  const note=useRef<HTMLParagraphElement>(null);
  const goal=goals[active], checked=choices[active];
  const list=goal.requests.filter((_,i)=>checked[i]);
  const need=list.length>1?list.slice(0,-1).join(', ')+' and '+list[list.length-1]:list[0];
  const message='Hi TECONZ, I’d like to '+goal.intro+'. '+(need?'I need help with '+need+'. ':'I’d like your advice on where to start. ')+'What would you suggest for the first phase, and what would it cost?';
  const state = copyState?.message === message ? copyState.status : 'idle';
  const copyId=useRef(0);
  useEffect(()=>{
    copyId.current+=1;
    const a=animateOnce(note.current,[{transform:'translateY(4px)',opacity:.45},{transform:'none',opacity:1}],290);
    return ()=>{a?.cancel()};
  },[message]);
  function toggle(i:number){
    setChoices(prev=>prev.map((row,n)=>n===active?row.map((itemChecked,k)=>k===i?!itemChecked:itemChecked):row));
  }
  async function copy(){
    const token=++copyId.current;
    try{
      await navigator.clipboard.writeText(message);
      if(token===copyId.current)setCopyState({status:'copied',message});
    }catch{
      if(token!==copyId.current || !note.current)return;
      const range=document.createRange();range.selectNodeContents(note.current);
      const sel=window.getSelection();sel?.removeAllRanges();sel?.addRange(range);
      setCopyState({status:'select',message});
    }
  }
  return <section ref={section} className="tcm tcm-brief" data-brief="" aria-labelledby="tcm-brief-title">
    <div className="tcm-prompt">
      <span className="tcm-label">Plan your project</span>
      <h2 id="tcm-brief-title">Build your brief.</h2>
      <p>Pick a goal and the work you need. Copy your brief into the contact form.</p>
      <label className="tcm-select"><select data-goal="" value={active} aria-label="Project goal" onChange={e=>onChange(Number(e.target.value) as GoalIndex)}>
        {goals.map((g,i)=><option key={g.label} value={i}>{g.label}</option>)}
      </select><Icon name="down"/></label>
      <div role="group" aria-label="Services to include" className="tcm-options">{goal.items.map((label,i)=>
        <button type="button" key={label} data-choice="" aria-pressed={checked[i]} onClick={()=>toggle(i)}><Icon name={checked[i]?'done':'plus'}/>{label}</button>)}</div>
    </div>
    <div className="tcm-note">
      <div className="tcm-address"><span>To <b>TECONZ</b></span><span className="tcm-stamp"><Icon name="plane"/></span></div>
      <p ref={note} aria-live="polite" data-message="">{message}</p>
      <div className="tcm-note-actions">
        <button type="button" className="tcm-copy" data-copy="" onClick={copy}><Icon name={state==='copied'?'done':'copy'}/>{state==='copied'?'Copied':'Copy brief'}</button>
        <Link data-project-cta="" className="tcm-go" href={contactHrefs[active]}>Contact us <Icon name="arrow"/></Link>
      </div>
      <span role="status" className={state==='select'?'tcm-warning':'tcm-sr'}>{state==='copied'?'Brief copied. Paste it into the contact form.':state==='select'?'Your brief is selected. Use Copy on your device, then paste it into the contact form.':''}</span>
    </div>
  </section>;
}
