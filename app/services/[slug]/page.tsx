import Link from "next/link";
import {services,projects,site,brand} from "../../data";
import Crumb from "../../crumb";
import Photo from "../../photo";
type Props={params:Promise<{slug:string}>};
export const generateStaticParams=()=>services.map(([slug])=>({slug}));
export async function generateMetadata({params}:Props){
 const {slug}=await params,s=services.find(x=>x[0]===slug)!;
 return {title:s[2]+" in Lancaster County",description:s[3],alternates:{canonical:site+"/services/"+slug+"/"}};
}
export default async function Service({params}:Props){
 const {slug}=await params,[,,title,text]=services.find(x=>x[0]===slug)!;
 return <section className="wrap block detail"><Crumb title={title} path={"/services/"+slug+"/"}/><small>Lancaster County, PA</small><h1>{title}</h1><p>{text}</p>
 <div className="grid">{projects.filter(x=>x.service===slug).map(p=><Link key={p.slug} href={"/projects/"+p.slug+"/"}><Photo hero id={p.images[0]}/>{p.title} · {p.inspiration?"Idea":"Project"}</Link>)}</div>
 <Link className="button" href="/#contact">Plan a project</Link>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Service",serviceType:title,description:text,areaServed:"Lancaster County, PA",provider:{"@type":"HomeAndConstructionBusiness",name:brand,url:site+"/"}})}}/></section>
}
