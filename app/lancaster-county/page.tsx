import Link from "next/link";
import {services,site} from "../data";
export const metadata={title:"Lancaster County tile installation",alternates:{canonical:site+"/lancaster-county/"}};
export default function Area(){return <section className="wrap block detail"><h1>Lancaster County, PA</h1><p>LANCO Tile and Stone provides tile installation labor for contractors and residential tile work for homeowners in Lancaster County. Share your job site or home location and preferred dates so we can confirm scheduling.</p>
<a className="button" href="https://www.google.com/maps/search/?api=1&query=Lancaster+County+Pennsylvania">View county map</a>
{services.map(([slug,,name])=><Link className="row" key={slug} href={"/services/"+slug+"/"}>{name}</Link>)}</section>}
