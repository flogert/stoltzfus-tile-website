"use client";
import {useEffect,useState} from "react";
import {contact,projects,brand} from "./data";
export default function Estimate(){
 const [project,set]=useState("");
 const [status,msg]=useState("");
 const [busy,lock]=useState(false);
 useEffect(()=>{const sync=()=>{const slug=new URLSearchParams(location.search).get("project");set(projects.find(x=>x.slug===slug)?.title||"")};sync();window.addEventListener("hashchange",sync);return()=>window.removeEventListener("hashchange",sync)},[]);
 const direct=contact.endpoint?.startsWith("https://");
 return <section className="estimate" id="contact"><div className="wrap grid">
 <div><small>Estimates</small><h2>Discuss your tile work</h2>
 <p>{direct?"Send your measurements and up to three photos.":"Prepare a project brief to share with your installer. Nothing is sent automatically."}</p>
 {contact.phone&&<a href={"tel:"+contact.phone}>Call {contact.displayPhone}</a>}
 {contact.email&&<a href={"mailto:"+contact.email}>{contact.email}</a>}</div>
 <form onSubmit={async e=>{
 e.preventDefault();const data=new FormData(e.currentTarget);
 const files=data.getAll("photos").filter((f):f is File=>f instanceof File && f.size>0);
 if(files.length>3||files.some(f=>f.size>5000000||!["image/jpeg","image/png","image/webp"].includes(f.type)))return msg("Choose up to three JPG, PNG or WebP photos, each under 5 MB.");
 const text=Array.from(data.entries()).filter(([,v])=>typeof v==="string"&&v).map(([k,v])=>k+": "+v).join("\n");
 lock(true);
 try{
 if(direct){const response=await fetch(contact.endpoint!,{method:"POST",body:data});if(!response.ok)throw Error();msg("Your request was submitted.")}
 else if(contact.email&&!files.length){location.href="mailto:"+contact.email+"?subject=Tile%20estimate&body="+encodeURIComponent(text);msg("Send the draft in your email app.")}
 else if(navigator.share&&navigator.canShare?.({text,...(files.length?{files}:{})})){await navigator.share({title:brand,text,...(files.length?{files}:{})});msg("Sharing finished.")}
 else {const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/plain"}));a.download="LANCO-project.txt";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);msg("Brief downloaded. Attach your original photos separately when sending.")}
 }catch{msg("Request not sent. Your details are still here.")}finally{lock(false)}
 }}>
 <label>Town<input name="Town" required autoComplete="address-level2"/></label>
 <label>Job scope or project idea<input name="Project" value={project} onChange={e=>set(e.target.value)} required placeholder="For example, a walk-in shower"/></label>
 <label>Dimensions, plans and target dates<textarea name="Plans" required rows={3}/></label>
 {(direct||contact.email)&&<label>Reply email<input name="Email" required type="email" autoComplete="email"/></label>}
 <label>Optional photos · up to 3, 5 MB each<input name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple/></label>
 {!direct&&<p>Use your device’s share menu or download a text brief. Downloads exclude photos.</p>}
 <button disabled={busy} className="button">{direct?"Request an estimate":"Share or save brief"}</button><p role="status">{status}</p>
 </form></div></section>
}
