import Link from "next/link";
import {services,site} from "../data";
export const metadata={title:"Lancaster County tile installation",alternates:{canonical:site+"/lancaster-county/"}};
export default function Area(){return <section className="wrap block detail"><h1>Lancaster County, PA</h1><p>Planning a renovation in Lancaster County? Include your town in your brief so travel and scheduling can be confirmed before a site visit.</p>
<a className="button" href="https://www.google.com/maps/search/?api=1&query=Lancaster+County+Pennsylvania">View county map</a>
{services.map(([slug,,name])=><Link className="row" key={slug} href={"/services/"+slug+"/"}>{name}</Link>)}</section>}
