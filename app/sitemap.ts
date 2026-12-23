import {site,services,projects} from "./data";
export const dynamic="force-static";
export default function sitemap(){return ["","faq/","lancaster-county/","privacy/","terms/",...services.map(([s])=>"services/"+s+"/"),...projects.map(p=>"projects/"+p.slug+"/")].map(path=>({url:site+"/"+path}))}
