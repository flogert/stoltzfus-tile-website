import {faq,site} from "../data";
export const metadata={title:"Tile installation FAQ for contractors and homeowners",alternates:{canonical:site+"/faq/"}};
export default function FAQ(){return <section className="wrap block detail"><h1>Tile installation questions for contractors and homeowners</h1>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>}
