"use client";
import {useEffect,useState} from "react";
import {contact,projects} from "./data";
import Call from "./call";

export default function Estimate(){
 const [project,setProject]=useState("");
 const [status,message]=useState("");
 const [busy,setBusy]=useState(false);
 useEffect(()=>{
  const sync=()=>{
   const slug=new URLSearchParams(location.search).get("project");
   setProject(projects.find(x=>x.slug===slug)?.title||"");
  };
  sync();
  window.addEventListener("hashchange",sync);
  return()=>window.removeEventListener("hashchange",sync);
 },[]);
 const endpoint=contact.endpoint?.startsWith("https://")?contact.endpoint:"";
 return <section className="estimate" id="contact" aria-labelledby="estimate-heading"><div className="wrap grid">
 <div><small>Contact LANCO</small><h2 id="estimate-heading">Tell us about your project</h2>
 <p>Call to discuss a home renovation or a contractor bid. If you have measurements, a tile selection or a start date in mind, have those handy.</p>
 <Call/>
 {contact.email&&<a href={"mailto:"+contact.email}>{contact.email}</a>}</div>
 <form aria-label="Project inquiry" onSubmit={async e=>{
  e.preventDefault();
  const form=e.currentTarget;
  const data=new FormData(form);
  const text=Array.from(data.entries()).filter(([,v])=>typeof v==="string"&&v).map(([k,v])=>k+": "+v).join("\n");
  message("");
  setBusy(true);
  try{
   if(endpoint){
    const response=await fetch(endpoint,{method:"POST",body:data,headers:{Accept:"application/json"}});
    if(!response.ok)throw Error();
    message("Thank you. Your project inquiry was submitted.");
    form.reset();setProject("");
   }else if(contact.email){
    location.href="mailto:"+contact.email+"?subject=Tile%20project%20inquiry&body="+encodeURIComponent(text);
    message("Send the draft in your email app. You can also call 610-914-7971.");
   }else{
    await navigator.clipboard.writeText(text);
    message("Project details copied. Call 610-914-7971 to discuss them with LANCO.");
   }
  }catch{message(endpoint?"Unable to submit. Please call 610-914-7971.":"Please call 610-914-7971 to share your project details.")}
  finally{setBusy(false)}
 }}>
 {(endpoint||contact.email)&&<><label>Your name<input name="Name" autoComplete="name" maxLength={100} required/></label>
 <label>Phone number<input name="Phone" autoComplete="tel" type="tel" maxLength={32} required/></label>
 <label>Email (optional)<input name="Email" autoComplete="email" type="email" maxLength={200}/></label></>}
 <label>Project town<input name="Town" required autoComplete="address-level2" maxLength={100}/></label>
 <label>Project type<input name="Project" value={project} onChange={e=>setProject(e.target.value)} maxLength={150} required placeholder="Shower remodel or installation labor"/></label>
 <label>Project details<textarea name="Plans" required rows={4} maxLength={1000} placeholder="Approximate size, materials and timing"/></label>
 {endpoint?<label>Optional project photo<input name="photos" type="file" accept="image/jpeg,image/png,image/webp"/></label>:<p>{contact.email?"Your email app will open with a draft. Attach any photos before sending.":"Prepare notes for your call. Copying saves them to your clipboard and does not send an inquiry."}</p>}
 <button disabled={busy} className="button">{busy?"Working…":endpoint?"Send project inquiry":contact.email?"Open email draft":"Copy project details"}</button>
 <p role="status">{status}</p>
 </form></div></section>
}
