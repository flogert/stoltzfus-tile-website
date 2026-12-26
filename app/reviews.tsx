"use client";
import {useEffect,useRef,useState} from "react";
import {contact} from "./data";

// Selected excerpts from the linked LANCO Google listing, December 2026.
const reviews=[
 {author:"The Reno Bros",stars:5,text:"Weston is by far one of the best installers in the area. You won't regret choosing him for your project!"},
 {author:"Braydon Martin",stars:5,text:"Awesome to work with."}
];

export default function Reviews(){
 const [current,set]=useState(0);
 const [paused,pause]=useState(false);
 const [visible,show]=useState(false);
 const region=useRef<HTMLElement>(null);
 const touch=useRef<number[]|null>(null);
 useEffect(()=>{
  const el=region.current;
  if(!el||!("IntersectionObserver" in window))return;
  const observer=new IntersectionObserver(([entry])=>show(entry.isIntersecting),{threshold:.25});
  observer.observe(el);
  return ()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  if(!visible||paused)return;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  const timer=setInterval(()=>{
   if(!motion.matches&&!document.hidden&&!document.querySelector("dialog[open]")&&!region.current?.matches(":hover"))
    set(i=>(i+1)%reviews.length);
  },8500);
  return ()=>clearInterval(timer);
 },[paused,visible]);
 function move(step:number){
  pause(true);
  set(i=>(i+step+reviews.length)%reviews.length);
 }
 return <section id="reviews" ref={region} aria-label="Google reviews" aria-roledescription="carousel">
  <div className="wrap testimonials">
   <div className="review-intro"><small>Customer reviews</small><h2>LANCO on Google</h2>
    <a href={contact.reviews}>Read all Google reviews</a>
   </div>
   <div className="review-panel">
    <div className="quotes" aria-live={paused?"polite":"off"} aria-atomic="true"
     onTouchStart={e=>{const t=e.touches[0];touch.current=e.touches.length===1?[t.clientX,t.clientY]:null}}
     onTouchCancel={()=>{touch.current=null}}
     onTouchEnd={e=>{const a=touch.current;touch.current=null;if(!a)return;
      const t=e.changedTouches[0],dx=t.clientX-a[0];
      if(Math.abs(dx)>Math.max(50,2*Math.abs(t.clientY-a[1])))move(dx<0?1:-1)}}>
     {reviews.map(({author,text,stars},i)=><figure key={author} aria-hidden={current!==i}>
      <div role="img" aria-label={stars+" out of 5 stars"} className="stars">
       {Array.from({length:stars},(_,n)=><svg key={n} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l3.4 7 7.6 1-5.5 5.4 1.3 7.6-6.8-3.6L5.2 22l1.3-7.6L1 9l7.6-1Z"/></svg>)}
      </div>
      <blockquote cite={contact.reviews}>“{text}”</blockquote>
      <figcaption>{author} <span>· Google review</span></figcaption>
     </figure>)}
    </div>
    <div className="review-nav">
     <button aria-label="Previous review" onClick={()=>move(-1)}>←</button>
     <span>{current+1} / {reviews.length}</span>
     <button aria-label="Next review" onClick={()=>move(1)}>→</button>
     <button className="review-play" onClick={()=>pause(!paused)}>{paused?"Resume":"Pause"} reviews</button>
    </div>
   </div>
  </div>
 </section>
}
