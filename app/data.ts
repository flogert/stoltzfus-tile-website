export const brand = "LANCO Tile and Stone";
export const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://flogert.github.io" + base).replace(/\/$/,"");
export const contact = {
  email: process.env.NEXT_PUBLIC_ESTIMATE_EMAIL,
  phone: "+16109147971",
  displayPhone: "610-914-7971",
  endpoint: process.env.NEXT_PUBLIC_ESTIMATE_ENDPOINT,
  reviews: "https://www.google.com/maps/place/LANCO+Tile+and+Stone/@40.1337954,-75.9163607,17z/data=!4m18!1m9!3m8!1s0x89c669be1e09f659:0x8977690a60e43444!2sLANCO+Tile+and+Stone!8m2!3d40.1337954!4d-75.9137858!9m1!1b1!16s%2Fg%2F11k3xylf51!3m7!1s0x89c669be1e09f659:0x8977690a60e43444!8m2!3d40.1337954!4d-75.9137858!9m1!1b1!16s%2Fg%2F11k3xylf51?entry=ttu"
};
export const photos: Record<string,string> = {
  graphite:"Black-framed glass shower with gray wall tile and a dark hexagon bathroom floor",
  bench:"Marble-look shower bench beneath a herringbone niche and twin rain heads",
  corner:"Corner view of the shower bench, horizontal grab bar and hexagonal mosaic floor",
  sprays:"Handheld spray and two overhead fixtures around a herringbone niche",
  mosaic:"Small hexagonal tiles around the square shower drain, viewed from the entrance",
  hooks:"Three hooks above a horizontal rail on a veined tile wall",
  rain:"Two shower heads against vertical gray tile beneath a slatted wood ceiling",
  niche:"Stone-look shower wall with two recessed shelves and a strip of narrow tiles",
  skylight:"Glass walk-in shower with marble-look walls, a half wall and a skylight",
};
export const services = [
  ["bathrooms","Bathrooms","Shower surrounds","Plan the waterproofing, drain slope and tile layout together. Mark shelf heights before setting the first row so bottles fit and grout lines meet the niche."],
  ["kitchens","Kitchens","Kitchen backsplashes","Start with the distance between countertop and cabinets. A layout centered on the range can keep cut tiles balanced at each end."],
  ["floors","Floors","Tile flooring","Check floor flatness, adjoining finishes and door clearances before choosing the tile size. Consider how grout lines will travel between rooms."],
  ["custom","Custom","Custom tilework","For fireplaces and feature walls, start at the focal point. A dry layout shows where the pattern will meet corners and trim."],
  ["commercial","Commercial","Commercial tile","For a busy interior, account for foot traffic, maintenance and the time the area can be closed during installation."]
];
export const detailTitles:Record<string,string> = {
 niche:"Recessed shelves",corner:"Bench & grab bar",sprays:"Herringbone niche",mosaic:"Hexagon mosaic floor",hooks:"Veined tile detail"
};
export type Project = {slug:string;title:string;service:string;images:string[];text:string;detail:string;inspiration?:boolean;before?:string};
export const projects:Project[] = [
  {slug:"wood-and-stone",title:"Wood & slate tones",service:"bathrooms",images:["rain","niche"],text:"Narrow vertical tiles frame the twin shower heads. Warm wood overhead picks up the copper tones in the gray surface.",detail:"Stacked vertical accent tile, large-format side walls and two recessed shelves."},
  {slug:"skylight-shower",title:"The skylight shower",service:"bathrooms",images:["skylight"],text:"Daylight reaches through a frameless glass enclosure to bring out the veining on the shower walls.",detail:"Marble-look wall tile, a contrasting small-format floor and a glass-topped half wall."},
  {slug:"marble-and-mosaic",title:"Marble & mosaic",service:"bathrooms",images:["bench","corner","sprays","mosaic","hooks"],text:"A herringbone inset breaks up the horizontal courses of veined tile above the built-in bench.",detail:"The shower pairs twin overhead fixtures with a small hexagonal mosaic floor. Explore the bench, niche, drain and wall details below."},
  {slug:"graphite-and-glass",title:"Graphite & glass",service:"bathrooms",images:["graphite"],text:"A black frame outlines the glass enclosure and echoes the dark hexagonal floor outside the shower.",detail:"Gray wall tile wraps around the window, with a lighter mosaic underfoot inside the glass."},
];
export const faq = [
 ["Can I hire LANCO for tile installation labor in Lancaster County?","Yes. Contractors can call 610-914-7971 with the job location, tile specifications, approximate square footage and target start date to discuss labor and availability."],
 ["Can you install tile in my home?","Yes. LANCO installs shower tile, kitchen backsplashes and floors in Lancaster County, PA. Call 610-914-7971 to discuss your space and request an estimate."],
 ["What should a contractor include in a tile bid request?","Share plans, tile sizes, layout details and the installation schedule. Specify who will supply materials and handle demolition, substrate preparation and waterproofing."],
 ["When should I schedule tile installation on a renovation?","Discuss the job before setting the final trade schedule. Confirm when the site will be ready, when materials arrive and when other trades need access."],
 ["What should I include in an estimate request?","Include the town, room dimensions and the finish you have in mind. A wide photo and one close-up of any damaged areas help explain the scope."],
 ["Can I use large tile on a shower floor?","The drain position and slope matter. A small mosaic can follow multiple slopes, while a linear drain can allow larger pieces. Check the tile’s wet-area rating."],
 ["What affects the installation schedule?","Demolition, subfloor repairs, waterproofing and curing time can all affect timing. Ask when the room will be ready for use."],
 ["Can you match an existing installation?","Include a photo in natural light, the tile dimensions and any markings on a spare tile or box. Color varies between production batches."]
];
