'use client';

import {useCallback, useEffect, useId, useLayoutEffect, useRef, useState} from 'react';
import type {PointerEvent} from 'react';

export type WorkFile={
  title:string;
  category:string;
  image:string;
  alt?:string;
  description?:string;
  url?:string;
  action?:()=>void;
  actionLabel?:string;
};
type Props={
  folder:string;
  projects:readonly WorkFile[];
  initialIndex?:number;
  opener?:HTMLElement | null;
  onDismiss:()=>void;
};

const paths={
  folder:'M3 18V6a2 2 0 012-2h4l3 3h7a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2ZM3 10h18',
  close:'M5 5l14 14M19 5 5 19', next:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',
  expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
  out:'M5 19 19 5M6 5h13v13',back:'M20 12H4m7-7-7 7 7 7',
  minus:'M5 12h14',plus:'M5 12h14m-7-7v14'
};
function Icon({name}:{name:keyof typeof paths}){
  return <svg width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d={paths[name]}/></svg>;
}
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile=()=>matchMedia('(max-width: 799px)').matches;
const number=(n:number)=>String(n).padStart(2,'0');

// Mount only once the selected folder has fanned its files out. No page-level scroll target.
export default function ProjectViewer({folder,projects,initialIndex=0,opener,onDismiss}:Props){
  const count=projects.length;
  const [index,setIndex]=useState(()=>Math.max(0,Math.min(initialIndex,count-1)));
  const [full,setFull]=useState(false),[zoom,setZoom]=useState(false);
  const project=projects[index];
  const modal=useRef<HTMLDialogElement>(null);
  const picture=useRef<HTMLButtonElement>(null),trigger=useRef<HTMLElement|null>(null);
  const closer=useRef<HTMLButtonElement>(null),back=useRef<HTMLButtonElement>(null);
  const gesture=useRef<{x:number;y:number;time:number;vertical:boolean;id:number}|null>(null);
  const suppressClick=useRef(false),closing=useRef(false),direction=useRef(1);
  const uid=useId();
  useLayoutEffect(()=>{
    const d=modal.current;
    if(!d)return;
    const prev=opener??document.activeElement;
    const x=window.scrollX,y=window.scrollY;
    d.showModal();
    closer.current?.focus({preventScroll:true});
    const active=mobile();
    const anim=reduce()?null:d.animate?.([
      {opacity:.35,transform:active?'translateY(90%)':'translateY(16px) scale(.965)'},
      {opacity:1,transform:'none'}
    ],{duration:active?340:255,easing:'cubic-bezier(.16,.85,.23,1)'});
    return ()=>{
      anim?.cancel();
      d.close();
      if(prev instanceof HTMLElement && prev.isConnected)prev.focus({preventScroll:true});
      if(Math.abs(scrollY-y)>1||Math.abs(scrollX-x)>1)window.scrollTo({left:x,top:y,behavior:'instant'});
    };
  },[opener]);
  const close=useCallback((after?:()=>void)=>{
    if(closing.current)return;
    closing.current=true;
    const d=modal.current;
    const finish=()=>{onDismiss();if(after)requestAnimationFrame(after)};
    if(!d||!d.animate||reduce()){finish();return}
    const anim=d.animate([{opacity:1,transform:getComputedStyle(d).transform},{opacity:0,transform:mobile()?'translateY(58%)':'translateY(8px) scale(.97)'}],
      {duration:155,easing:'ease-in',fill:'forwards'});
    anim.onfinish=()=>{if(d.isConnected)finish()};
  },[onDismiss]);
  function select(i:number,dir?:number){
    if(count<2||full||closing.current)return;
    const next=(i+count)%count;
    if(next===index)return;
    direction.current=dir??(next>index?1:-1);
    setIndex(next);
  }
  useLayoutEffect(()=>{
    const img=picture.current;
    if(!img||reduce())return;
    const anim=img.animate?.([{opacity:.38,transform:'translateX('+direction.current*22+'px) scale(.984)'},{opacity:1,transform:'none'}],{duration:295,easing:'cubic-bezier(.15,.72,.22,1)'});
    return ()=>anim?.cancel();
  },[index]);
  useEffect(()=>{
    if(full)back.current?.focus({preventScroll:true});
    else if(trigger.current){trigger.current.focus({preventScroll:true});trigger.current=null}
  },[full]);
  function inspect(el:HTMLElement){
    trigger.current=el;setZoom(false);setFull(true);
  }
  function dismiss(){if(full)setFull(false);else close()}
  function start(e:PointerEvent<HTMLElement>,vertical:boolean){
    if(!e.isPrimary||e.button!==0||closing.current)return;
    suppressClick.current=false;
    gesture.current={x:e.clientX,y:e.clientY,time:performance.now(),id:e.pointerId,vertical};
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e:PointerEvent<HTMLElement>){
    const g=gesture.current;
    if(!g||e.pointerId!==g.id||!e.isPrimary)return;
    const dx=e.clientX-g.x,dy=e.clientY-g.y;
    if(Math.max(Math.abs(dx),Math.abs(dy))>8)suppressClick.current=true;
    if(reduce())return;
    if(g.vertical && modal.current)modal.current.style.transform='translateY('+Math.max(0,dy)+'px)';
    else if(picture.current)picture.current.style.transform='translateX('+Math.max(-65,Math.min(65,dx*.4))+'px)';
  }
  function end(e:PointerEvent<HTMLElement>,cancel=false){
    const g=gesture.current;
    if(!g||e.pointerId!==g.id)return;
    gesture.current=null;
    const dx=e.clientX-g.x,dy=e.clientY-g.y;
    const speed=dy/Math.max(1,performance.now()-g.time);
    const el=g.vertical?modal.current:picture.current;
    const last=el?.style.transform;
    if(!cancel&&g.vertical&&mobile()&&(dy>92||(dy>36&&speed>.58))){close();return}
    if(el)el.style.transform='';
    if(!cancel&&!g.vertical&&Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.22){
      suppressClick.current=true;const step=dx<0?1:-1;select(index+step,step);return;
    }
    if(last&&!reduce())el?.animate?.([{transform:last},{transform:'none'}],{duration:175,easing:'ease-out'});
  }
  if(!project)return null;
  const safeUrl=project.url && /^(https?:\/\/|\/(?!\/))/i.test(project.url)?project.url:undefined;
  return <dialog className="tpv" ref={modal} data-full={full} aria-labelledby={uid}
     onCancel={e=>{e.preventDefault();dismiss()}} onClick={e=>{
       const d=modal.current;if(!d||e.target!==d)return;
       const r=d.getBoundingClientRect();
       if(e.clientY<r.top||e.clientX<r.left||e.clientY>r.bottom||e.clientX>r.right)dismiss();
     }} onKeyDown={e=>{
       if(full||e.altKey||e.metaKey||e.ctrlKey)return;
       if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const step=e.key==='ArrowRight'?1:-1;select(index+step,step)}
     }}>
    <div className="tpv-inner">
      <div className="tpv-handle" aria-hidden="true" onPointerDown={e=>start(e,true)} onPointerMove={move} onPointerCancel={e=>end(e,true)} onPointerUp={e=>end(e)}><span/></div>
      <div className="tpv-head">
        {full?<button className="tpv-icon" type="button" onClick={()=>setFull(false)} ref={back} aria-label="Back to projects"><Icon name="back"/></button>:<span className="tpv-folder"><Icon name="folder"/></span>}
        <h2 id={uid}>{full?project.title:folder}</h2>
        {!full&&<span className="tpv-index">{number(index+1)} <span>/</span> {number(count)}</span>}
        <button type="button" className="tpv-icon" ref={closer} data-close="" aria-label="Close folder" onClick={()=>close()}><Icon name="close"/></button>
      </div>
      {full?<div className="tpv-light">
        <div className="tpv-zoom" data-magnified={zoom} key={String(zoom)}><img src={project.image} alt={project.alt||project.title}/></div>
        <button type="button" className="tpv-icon" aria-label={zoom?'Fit image':'Zoom in'} onClick={()=>setZoom(!zoom)}><Icon name={zoom?'minus':'plus'}/></button>
      </div>:null}
      <div className="tpv-content" hidden={full}>
        <div className="tpv-stage">
          <button type="button" ref={picture} data-stage-art="" aria-label={'Enlarge '+project.title} onClick={e=>{
            if(!e.detail||!suppressClick.current)inspect(e.currentTarget);
            suppressClick.current=false;
          }} onPointerDown={e=>start(e,false)} onPointerMove={move} onPointerCancel={e=>end(e,true)} onPointerUp={e=>end(e)}>
            <img key={project.image} data-main-image="" alt={project.alt||project.title} src={project.image} draggable="false"/>
            <span className="tpv-expand"><Icon name="expand"/></span>
          </button>
        </div>
        <div className="tpv-copy" aria-live="polite" aria-atomic="true">
          <div className="tpv-tag">{project.category}</div>
          <h3 data-project-title="">{project.title}</h3>
          {project.description&&<p>{project.description}</p>}
        </div>
        <div className="tpv-picker" role="group" aria-label="Choose a project">
          {count>1&&<button type="button" className="tpv-step" aria-label="Previous project" onClick={()=>select(index-1,-1)}><Icon name="prev"/></button>}
          {projects.map((p,i)=><button key={p.title+i} className="tpv-pick" type="button" aria-pressed={index===i} aria-label={'Show '+p.title} data-choose="" onClick={()=>select(i)}>
            <img src={p.image} alt="" draggable="false"/><span>{p.title}</span>
          </button>)}
          {count>1&&<button type="button" className="tpv-step" aria-label="Next project" onClick={()=>select(index+1,1)}><Icon name="next"/></button>}
        </div>
        {project.action?<button type="button" className="tpv-primary" onClick={()=>close(project.action)}>{project.actionLabel||'View project'}<Icon name="out"/></button>:
          safeUrl?<a className="tpv-primary" href={safeUrl} target="_blank" rel="noreferrer noopener">{project.actionLabel||'Visit live project'}<Icon name="out"/></a>:
          <button type="button" className="tpv-primary" onClick={e=>inspect(e.currentTarget)}>View full image <Icon name="expand"/></button>}
      </div>
    </div>
  </dialog>
}
