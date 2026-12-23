import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import "@fontsource-variable/outfit/index.css";
import "./globals.css";
import {brand,site,base,contact} from "./data";
export const metadata:Metadata={metadataBase:new URL(site),title:{default:brand+" | Lancaster County, PA",template:"%s | "+brand},description:"Explore tile installations in Lancaster County, Pennsylvania, from custom showers to kitchen backsplashes and floors.",icons:{icon:base+"/media/icon.png"},openGraph:{images:[site+"/media/skylight-960.webp"]},verification:{google:process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION}};
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>
 <a className="skip" href="#main">Skip to content</a>
 <header><div className="wrap nav"><Link href="/" aria-label={brand+" home"}><Image priority width={92} height={84} className="logo" src={base+"/media/logo.webp"} alt={brand}/></Link>
 <nav aria-label="Main"><Link href="/#gallery">Projects</Link><Link href="/#services">Services</Link><Link href="/lancaster-county/">Area</Link><Link href="/faq/">FAQ</Link></nav>
 <Link className="button" href="/#contact">Plan a project</Link></div></header>
 <main id="main">{children}</main>
 {process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN&&<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({token:process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN})}/>}
 <footer><div className="wrap"><strong>{brand}</strong><p>Lancaster County, Pennsylvania</p>
 <nav aria-label="Footer"><Link href="/">Home</Link><Link href="/#gallery">Gallery</Link><Link href="/#contact">Estimate</Link><Link href="/privacy/">Privacy</Link><Link href="/terms/">Terms</Link>{contact.reviews&&<a href={contact.reviews}>Google reviews</a>}</nav></div></footer>
 <div className="dock" role="navigation" aria-label="Quick contact">{contact.phone&&<a href={"tel:"+contact.phone}>Call</a>}<Link href="/#contact">Plan a project</Link></div>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"HomeAndConstructionBusiness",name:brand,url:site+"/",logo:site+"/media/logo.webp",telephone:contact.phone,email:contact.email,areaServed:"Lancaster County, Pennsylvania"})}}/>
 </body></html>
}
