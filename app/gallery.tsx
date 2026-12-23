"use client";
import {useState,useRef,useEffect} from "react";
import Link from "next/link";
import {projects,services,Project} from "./data";
import Photo from "./photo";

export function Hero(){
 const [index,set]=useState(0);
 const project=projects[index];
 return <section aria-label="Featured projects" className="hero">
  <div className="intro"><small>Lancaster County, PA</small><h1>Custom tile<br/> &amp; <em>stone.</em></h1><p>Explore shower details, kitchen backsplashes and tile floors for your home.</p><a href="#gallery" className="button">Explore the gallery</a></div>
  <div className="scene"><Photo key={index} id={project.images[0]} hero/>
   <div className="caption"><Link aria-live="polite" href={"/projects/"+project.slug+"/"}>{project.title}</Link>
    <button aria-label="Previous featured project" onClick={()=>set(1-index)}>←</button><button aria-label="Next featured project" onClick={()=>set(1-index)}>→</button>
   </div>
  </div>
 </section>
}

export function Gallery(){
 const [filter,choose]=useState("All");
 const [idx,set]=useState(0);
 const [open,show]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const start=useRef<number[]|null>(null);
 const visible=projects.filter(p=>filter==="All" || services.find(s=>s[0]===p.service)?.[1]===filter);
 const slides=visible.flatMap(p=>p.images.map(id=>({id,p})));
 const {id,p}=slides[idx]||slides[0];
 function step(delta:number){set(i=>(i+delta+slides.length)%slides.length)}
 function launch(project:Project){
   set(slides.findIndex(x=>x.p===project));show(true);dialog.current?.showModal();
 }
 return <section className="wrap block" id="gallery" aria-labelledby="gallery-heading">
 <small>Our work &amp; design ideas</small><h2 id="gallery-heading">Project gallery</h2>
 <div className="filters" role="group" aria-label="Filter projects">{["All",...services.map(s=>s[1])].map(name=><button key={name} aria-pressed={name===filter} aria-controls="projects" onClick={()=>{choose(name);set(0)}}>{name}</button>)}</div>
 <span role="status" className="sr">{filter}, {visible.length} {visible.length===1?"result":"results"}</span>
 <div className="grid" key={filter} id="projects">{visible.map((project,i)=>
 <article key={project.slug} className="project-card" style={{animationDelay:i*55+"ms"}}>
 <button className="thumb" aria-label={"Enlarge "+project.title} aria-haspopup="dialog" onClick={()=>launch(project)}><Photo id={project.images[0]} decorative/><span aria-hidden="true">＋</span></button>
 <small>{project.inspiration?"Design inspiration":"LANCO project"} · {project.images.length===1?"1 photo":project.images.length+" photos"}</small>
 <h3><Link href={"/projects/"+project.slug+"/"}>{project.title} <span aria-hidden="true">↗</span></Link></h3></article>)}</div>
 <dialog ref={dialog} aria-labelledby="project-title" onClose={()=>show(false)} onKeyDown={e=>{
 if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1);
 }}>
 <div className="tools"><button onClick={()=>dialog.current?.close()} aria-label="Close viewer">×</button>
 {slides.length>1&&<><button aria-label="Previous photo" onClick={()=>step(-1)}>←</button><button aria-label="Next photo" onClick={()=>step(1)}>→</button></>}</div>
 {open&&<div className="full" onTouchStart={e=>{const t=e.touches[0];start.current=e.touches.length===1?[t.clientX,t.clientY]:null}}
 onTouchCancel={()=>{start.current=null}} onTouchEnd={e=>{const a=start.current;start.current=null;if(!a||window.visualViewport && window.visualViewport.scale>1)return;
 const t=e.changedTouches[0],dx=t.clientX-a[0];if(Math.abs(dx)>Math.max(48,Math.abs(t.clientY-a[1])*2))step(dx<0?1:-1)}}>
 <Photo key={id} id={id} large/></div>}
 <div aria-live="polite" aria-atomic="true"><h3 id="project-title">{p.title}</h3><p>{idx+1} of {slides.length} · {p.inspiration?"Design inspiration":"LANCO project"}</p></div>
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
 document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));return ()=>observer.disconnect();
 },[]);
 return null;
}
