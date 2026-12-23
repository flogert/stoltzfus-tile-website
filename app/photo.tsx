import {base,photos} from "./data";
export default function Photo({id,hero=false,large=false,decorative=false}:{id:string;hero?:boolean;large?:boolean;decorative?:boolean}){
 const sizes=large?"100vw":hero?"(max-width: 720px) 100vw, 57vw":"(max-width: 720px) 94vw, 45vw";
 const src=(format:string)=>[480,960,1600].map(w=>base+"/media/"+id+"-"+w+"."+format+" "+w+"w").join(", ");
 return <picture>
 <source type="image/avif" srcSet={src("avif")} sizes={sizes}/>
 <img src={base+"/media/"+id+"-960.webp"} srcSet={src("webp")} sizes={sizes} alt={decorative?"":photos[id]} loading={hero||large?"eager":"lazy"} fetchPriority={hero?"high":"auto"} decoding="async"/>
 </picture>
}
