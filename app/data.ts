export const brand = "LANCO Tile and Stone";
export const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://flogert.github.io" + base).replace(/\/$/,"");
export const contact = {
  email: process.env.NEXT_PUBLIC_ESTIMATE_EMAIL,
  phone: process.env.NEXT_PUBLIC_PHONE,
  endpoint: process.env.NEXT_PUBLIC_ESTIMATE_ENDPOINT,
  reviews: process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL
};
export const photos: Record<string,string> = {
  rain:"Two shower heads against vertical gray tile beneath a slatted wood ceiling",
  niche:"Stone-look shower wall with two recessed shelves and a strip of narrow tiles",
  skylight:"Glass walk-in shower with marble-look walls, a half wall and a skylight",
  flooring:"Light large-format flooring flowing through an open kitchen",
  kitchen:"Pale tile backsplash below gray kitchen cabinets",
  commercial:"Gray cabinetry and light backsplash in a compact kitchen",
  custom:"Warm neutral fireplace surround with a wall-mounted screen",
  showers:"White tiled shower with a dark floor and a wood vanity"
};
export const services = [
  ["bathrooms","Bathrooms","Shower surrounds","Plan the waterproofing, drain slope and tile layout together. Mark shelf heights before setting the first row so bottles fit and grout lines meet the niche."],
  ["kitchens","Kitchens","Kitchen backsplashes","Start with the distance between countertop and cabinets. A layout centered on the range can keep cut tiles balanced at each end."],
  ["floors","Floors","Tile flooring","Check floor flatness, adjoining finishes and door clearances before choosing the tile size. Consider how grout lines will travel between rooms."],
  ["custom","Custom","Custom tilework","For fireplaces and feature walls, start at the focal point. A dry layout shows where the pattern will meet corners and trim."],
  ["commercial","Commercial","Commercial tile","For a busy interior, account for foot traffic, maintenance and the time the area can be closed during installation."]
];
export type Project = {slug:string;title:string;service:string;images:string[];text:string;detail:string;inspiration?:boolean;before?:string};
export const projects:Project[] = [
  {slug:"wood-and-stone",title:"Wood & slate tones",service:"bathrooms",images:["rain","niche"],text:"Narrow vertical tiles frame the twin shower heads. Warm wood overhead picks up the copper tones in the gray surface.",detail:"Stacked vertical accent tile, large-format side walls and two recessed shelves."},
  {slug:"skylight-shower",title:"The skylight shower",service:"bathrooms",images:["skylight"],text:"Daylight reaches through a frameless glass enclosure to bring out the veining on the shower walls.",detail:"Marble-look wall tile, a contrasting small-format floor and a glass-topped half wall."},
  {slug:"soft-gray-kitchen",title:"Soft gray kitchen",service:"kitchens",images:["kitchen"],text:"A pale backsplash ties the counters to the upper cabinets.",detail:"Low-contrast backsplash and matching trim.",inspiration:true},
  {slug:"open-plan-floor",title:"Open-plan flooring",service:"floors",images:["flooring"],text:"A continuous pale floor links the island, dining area and garden doors.",detail:"Large-format tile with narrow joints.",inspiration:true},
  {slug:"fireplace",title:"A warm hearth",service:"custom",images:["custom"],text:"A quiet surround keeps the fireplace at the center of the room.",detail:"Stone tones and a full-height surround.",inspiration:true},
  {slug:"compact-kitchen",title:"Compact kitchenette",service:"commercial",images:["commercial"],text:"A compact backsplash idea for a staff kitchen.",detail:"Pale wall finish with contrasting hardware.",inspiration:true}
];
export const faq = [
 ["What should I include in an estimate request?","Include the town, room dimensions and the finish you have in mind. A wide photo and one close-up of any damaged areas help explain the scope."],
 ["Can I use large tile on a shower floor?","The drain position and slope matter. A small mosaic can follow multiple slopes, while a linear drain can allow larger pieces. Check the tile’s wet-area rating."],
 ["What affects the installation schedule?","Demolition, subfloor repairs, waterproofing and curing time can all affect timing. Ask when the room will be ready for use."],
 ["Can you match an existing installation?","Include a photo in natural light, the tile dimensions and any markings on a spare tile or box. Color varies between production batches."]
];
