import {contact} from "./data";

export default function Call(){
 return <a className="phone-cta" href={"tel:"+contact.phone}>
  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
   <path d="M4 3h4l2 5-3 2c1.4 3.2 3.8 5.6 7 7l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 2 5c0-1 1-2 2-2Z"/>
  </svg>
  Call {contact.displayPhone}
 </a>
}
