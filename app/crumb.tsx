import Link from "next/link";
import {site} from "./data";
export default function Crumb({title,path}:{title:string;path:string}){
return <><nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">{title}</span></nav>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:["Home",title].map((name,i)=>({"@type":"ListItem",position:i+1,name,item:site+(i?path:"/")}))})}}/></>}
