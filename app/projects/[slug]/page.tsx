import Link from "next/link";
import Photo from "../../photo";
import {projects,site} from "../../data";
import {Compare} from "../../gallery";
import Crumb from "../../crumb";
type Props={params:Promise<{slug:string}>};
export const generateStaticParams=()=>projects.map(({slug})=>({slug}));
export async function generateMetadata({params}:Props){
 const {slug}=await params,p=projects.find(x=>x.slug===slug)!;
 return {title:p.title,description:p.text,alternates:{canonical:site+"/projects/"+slug+"/"},openGraph:{images:[site+"/media/"+p.images[0]+"-960.webp"]}};
}
export default async function Project({params}:Props){
 const {slug}=await params,p=projects.find(x=>x.slug===slug)!;
 const related=projects.filter(x=>x!==p).sort((a,b)=>Number(b.service===p.service)-Number(a.service===p.service)).slice(0,2);
 return <article className="wrap block detail"><Crumb title={p.title} path={"/projects/"+slug+"/"}/>
 <small>{p.inspiration?"Design inspiration":"LANCO project"}</small><h1>{p.title}</h1><p>{p.text}</p><p>{p.detail}</p>
 <div className="grid">{p.images.map((id,i)=><a key={id} href={(process.env.NEXT_PUBLIC_BASE_PATH||"")+"/media/"+id+"-1600.webp"}><Photo id={id} hero={i===0}/></a>)}</div>
 {p.before&&<Compare before={p.before} after={p.images[0]}/>}
 <Link className="button" href={"/?project="+slug+"#contact"}>Plan a similar project</Link>
 <h2>More to explore</h2>{related.map(x=><Link key={x.slug} className="row" href={"/projects/"+x.slug+"/"}>{x.title} · {x.inspiration?"Idea":"Project"}</Link>)}</article>
}
