"use client";
import {useState,useRef,useEffect} from "react";
import Link from "next/link";
import {projects,photos,detailTitles} from "./data";
import Photo from "./photo";

export function Hero(){
 const [index,set]=useState(0);
 const project=projects[index];
 return <section aria-label="Featured projects" className="hero">
  <div className="intro"><small>Lancaster County, PA</small><h1>Custom tile<br/> &amp; <em>stone.</em></h1><p>Explore shower details, kitchen backsplashes and tile floors for your home.</p><a href="#gallery" className="button">Explore the gallery</a></div>
  <div className="scene"><Photo key={index} id={project.images[0]} hero/>
   <div className="caption"><Link aria-live="polite" href={"/projects/"+project.slug+"/"}>{project.title}</Link>
    <button aria-label="Previous featured project" onClick={()=>set((index+projects.length-1)%projects.length)}>←</button><button aria-label="Next featured project" onClick={()=>set((index+1)%projects.length)}>→</button>
   </div>
  </div>
 </section>
}

export function Gallery(){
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
 <div className="grid" id="projects">{slides.map(({id,p,title},i)=>
 <article key={id} className="project-card" style={{animationDelay:i*95+"ms"}}>
 <button className="thumb" aria-label={"Enlarge "+title} aria-haspopup="dialog" onClick={()=>launch(i)}><Photo id={id} decorative/><span aria-hidden="true">＋</span></button>
 <h3><Link href={"/projects/"+p.slug+"/"}>{title} <span aria-hidden="true">↗</span></Link></h3></article>)}</div>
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
 document.querySelectorAll(".reveal, .project-card").forEach(el=>observer.observe(el));return ()=>observer.disconnect();
 },[]);
 return null;
}
