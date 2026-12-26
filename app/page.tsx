
import {preload} from "react-dom";
import {Hero,Gallery,Reveal} from "./gallery";
import Reviews from "./reviews";
import {site} from "./data";
import Estimate from "./estimate";
export const metadata={alternates:{canonical:site+"/"}};
export default function Home(){const url=(process.env.NEXT_PUBLIC_BASE_PATH||"")+"/media/rain-";preload(url+"960.avif",{as:"image",type:"image/avif",fetchPriority:"high",imageSrcSet:[480,960,1600].map(w=>url+w+".avif "+w+"w").join(", "),imageSizes:"(max-width: 720px) 100vw, 57vw"});return <>
 <Hero/><Gallery/><Reveal/>
 <Reviews/>
 <Estimate/>
 </>}
