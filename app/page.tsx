
import {preload} from "react-dom";
import {Hero,Gallery,Reveal} from "./gallery";
import {site,contact} from "./data";
import Estimate from "./estimate";
export const metadata={alternates:{canonical:site+"/"}};
export default function Home(){const url=(process.env.NEXT_PUBLIC_BASE_PATH||"")+"/media/rain-";preload(url+"960.avif",{as:"image",type:"image/avif",fetchPriority:"high",imageSrcSet:[480,960,1600].map(w=>url+w+".avif "+w+"w").join(", "),imageSizes:"(max-width: 720px) 100vw, 57vw"});return <>
 <Hero/><Gallery/><Reveal/>
 <section id="reviews" aria-labelledby="reviews-title">
  <div className="wrap review-content">
   <div><small>Customer reviews</small><h2 id="reviews-title">LANCO on Google</h2>
   <p>Read what customers say about our tile work. If we’ve worked on your home or job site, you can share your experience there, too.</p></div>
   {contact.reviews?<a className="button" href={contact.reviews}>Read Google reviews</a>:<a className="button" href={"tel:"+contact.phone}>Call to share feedback</a>}
  </div>
 </section>
 <Estimate/>
 </>}
