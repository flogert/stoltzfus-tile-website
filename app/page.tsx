import Link from "next/link";
import {preload} from "react-dom";
import {Hero,Gallery,Reveal} from "./gallery";
import {site,services,faq} from "./data";
import Estimate from "./estimate";
export const metadata={alternates:{canonical:site+"/"}};
export default function Home(){const url=(process.env.NEXT_PUBLIC_BASE_PATH||"")+"/media/rain-";preload(url+"960.avif",{as:"image",type:"image/avif",fetchPriority:"high",imageSrcSet:[480,960,1600].map(w=>url+w+".avif "+w+"w").join(", "),imageSizes:"(max-width: 720px) 100vw, 57vw"});return <>
 <Hero/><Gallery/><Reveal/>
 <section className="wrap block grid audiences" aria-label="Tile installation in Lancaster County">
 {faq.slice(0,2).map(([question,answer],i)=><article key={question}>
  <small>{i===0?"For contractors":"For homeowners"}</small>
  <h2>{i===0?"Tile installation labor":"Residential tile projects"}</h2>
  <h3>{question}</h3><p>{answer}</p>
  <Link href="#contact">{i===0?"Discuss a bid":"Request a home estimate"} →</Link>
 </article>)}
 </section>
 <section id="services" className="wrap block reveal"><small>Installation services</small><h2>Tile by space</h2>
 {services.map(([slug,,name])=><Link key={slug} className="row" href={"/services/"+slug+"/"}>{name}<span aria-hidden="true">↗</span></Link>)}</section>
 <Estimate/>
 </>}
