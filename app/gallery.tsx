"use client";
import {useState,useRef,useEffect} from "react";
import Link from "next/link";
import {projects,photos,detailTitles} from "./data";
import Photo from "./photo";

// Each piece uses the same full-scene image and a different crop.
const pieces=Array.from({length:20},(_,i)=>{
 const row=Math.floor(i/5),col=i%5;
 return {row,col,delay:(row*5+(row%2===0?col:4-col))*46};
});
function TileScene({id}:{id:string}){
 const [loaded,setLoaded]=useState(false);
 const [finished,setFinished]=useState(false);
 const scene=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const img=scene.current?.querySelector("img");
  if(img)img.decode().then(()=>setLoaded(true)).catch(()=>{});
 },[]);
 return <div ref={scene} className="tile-scene" data-laying={loaded&&!finished?"true":"false"}
  onLoadCapture={e=>{if(e.target instanceof HTMLImageElement)setLoaded(true)}}>
  <Photo id={id} hero/>
  {loaded&&!finished&&<div className="tile-layers" aria-hidden="true">
   {pieces.map(({row,col,delay},i)=><span key={i} className="tile-piece"
    style={{backgroundImage:`url(${process.env.NEXT_PUBLIC_BASE_PATH||""}/media/${id}-960.webp)`,
     clipPath:`inset(${row*25}% ${(4-col)*20}% ${(3-row)*25}% ${col*20}%)`,
     animationDelay:delay+"ms","--tile-x":(col%2===0?"-6px":"6px"),
     "--tile-y":"8px"} as React.CSSProperties}
    onAnimationEnd={()=>{if(i===15)setFinished(true)}}/>)}
  </div>}
 </div>;
}

export function Hero(){
 const [index,set]=useState(0);
 const project=projects[index];
 return <section aria-label="Featured projects" className="hero">
  <div className="intro"><small>Lancaster County, PA</small><h1>Custom tile<br/> &amp; <em>stone.</em></h1><p>We provide tile installation labor for contractors and custom showers, backsplashes and floors for homeowners.</p><a href="#gallery" className="button">Explore the gallery</a></div>
  <div className="scene"><TileScene key={project.slug} id={project.images[0]}/>
   <div className="caption"><Link aria-live="polite" href={"/projects/"+project.slug+"/"}>{project.title}</Link>
    <button aria-label="Previous featured project" onClick={()=>set((index+projects.length-1)%projects.length)}>←</button><button aria-label="Next featured project" onClick={()=>set((index+1)%projects.length)}>→</button>
   </div>
  </div>
 </section>
}

export function Gallery(){
 const [paused,pause]=useState(false);
 const [direction,turn]=useState(0);
 const [idx,set]=useState(0);
 const [open,show]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const start=useRef<number[]|null>(null);
 const slides=projects.flatMap(p=>p.images.map((id,i)=>({id,p,title:i===0?p.title:detailTitles[id] || photos[id]})));
 const {id,p}=slides[idx];
 function step(delta:number){turn(delta);set(i=>(i+delta+slides.length)%slides.length)}
 function launch(index:number){
   turn(0);set(index);show(true);dialog.current?.showModal();
 }
 return <section className="wrap block" id="gallery" aria-labelledby="gallery-heading">
 <small>LANCO Tile and Stone</small><h2 id="gallery-heading">Project gallery</h2>
 <button className="fade-control" onClick={()=>pause(!paused)}>{paused?"Resume":"Pause"} photo rotation</button>
 <div className="mosaic-frame" data-paused={paused||open}>
 <svg className="gallery-gold" viewBox="0 0 340 228" aria-hidden="true" focusable="false" fill="none">
  <path pathLength="1" d="M139 31 L113 5 4 114 113 223 139 197"/>
  <path pathLength="1" d="M201 31 L227 5 336 114 227 223 201 197"/>
 </svg>
 <div className="grid" id="projects">
 <svg className="diamond-line" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
  <path pathLength="1" d="M0 0 H100 V100 H0 Z" fill="none" vectorEffect="non-scaling-stroke"/>
 </svg>
 {[["rain"],["niche","skylight"],["bench","corner"],["sprays","mosaic"],["graphite","hooks"]].map(([id,alternate],group)=>{
  const other=slides.findIndex(slide=>slide.id===alternate);
  const i=slides.findIndex(slide=>slide.id===id);
  if(i<0)return null;
  return <article key={id} className={"mosaic-piece mosaic-group-"+group}
   style={{"--card-delay":group*110+"ms"} as React.CSSProperties}>
   <button className="thumb" aria-label={"Enlarge "+slides[i].title} aria-description={other>=0?"Alternates with "+slides[other].title:undefined} aria-haspopup="dialog" onClick={event=>{
    const overlay=event.currentTarget.querySelector("picture:nth-child(2)");
    launch(overlay && Number(getComputedStyle(overlay).opacity)>=.5?other:i);
   }}><Photo id={id} decorative/>{other>=0&&<Photo id={alternate} decorative/>}<span aria-hidden="true">＋</span></button>
  </article>
 })}
 </div></div>
 <button className="button all-photos" aria-haspopup="dialog" onClick={()=>launch(0)}>View all {slides.length} photos</button>
 <nav className="gallery-links" aria-label="Project details">{projects.map(p=><Link key={p.slug} href={"/projects/"+p.slug+"/"}>{p.title} <span aria-hidden="true">↗</span></Link>)}</nav>
 <dialog ref={dialog} aria-labelledby="project-title" onClose={()=>show(false)} onKeyDown={e=>{
 if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1);
 }}>
 <div className="tools"><button onClick={()=>dialog.current?.close()} aria-label="Close viewer">×</button>
 {slides.length>1&&<><button aria-label="Previous photo" onClick={()=>step(-1)}>←</button><button aria-label="Next photo" onClick={()=>step(1)}>→</button></>}</div>
 {open&&<div className="full" data-direction={direction} onTouchStart={e=>{const t=e.touches[0];start.current=e.touches.length===1?[t.clientX,t.clientY]:null}}
 onTouchCancel={()=>{start.current=null}} onTouchEnd={e=>{const a=start.current;start.current=null;if(!a||window.visualViewport && window.visualViewport.scale>1)return;
 const t=e.changedTouches[0],dx=t.clientX-a[0];if(Math.abs(dx)>Math.max(48,Math.abs(t.clientY-a[1])*2))step(dx<0?1:-1)}}>
 <Photo key={id} id={id} large/></div>}
 <div aria-live="polite" aria-atomic="true"><h3 id="project-title">{slides[idx].title}</h3><p>{idx+1} of {slides.length} · {photos[id]}</p></div>
 <Link href={"/projects/"+p.slug+"/"} onClick={()=>dialog.current?.close()}>See details</Link>
 </dialog></section>
}

export function Compare({before,after}:{before:string;after:string}){
 const [value,set]=useState(50);
 return <div><div className="compare"><Photo id={after}/><div style={{clipPath:"inset(0 "+(100-value)+"% 0 0)"}}><Photo id={before}/></div></div>
 <label>Before and after<input type="range" value={value} aria-valuetext={value+"% before"} onChange={e=>set(Number(e.target.value))}/></label></div>
}

export function Reveal(){
 useEffect(()=>{
 if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("seen");observer.unobserve(e.target)}}));
 document.querySelectorAll(".reveal, .mosaic-piece").forEach(el=>observer.observe(el));return ()=>observer.disconnect();
 },[]);
 return null;
}
