// Organisations shown on the home page and on Partner with us. Only list an
// organisation that has agreed to show its logo.
// mark: the logo is a symbol without the name, so the name is shown under it.
// tile: "dark" for logos made for dark backgrounds.
export type Partner = {
  name: string;
  logo?: string;
  href?: string;
  mark?: boolean;
  tile?: "dark";
};

// Independent communities we co-run events with. They are partners, not part
// of UPAI Labs. Without a logo, the name is shown on a dark tile.
export const partnerCommunities: Partner[] = [
  {
    name: "GDG Lucknow",
    logo: "/partners/gdg-lucknow.png",
    href: "https://www.commudle.com/communities/gdg-lucknow",
    tile: "dark",
  },
  { name: "CIC Lucknow", logo: "/partners/cic-lucknow.png", tile: "dark" },
  { name: "Android Lucknow", href: "https://www.commudle.com/communities/android-lucknow", tile: "dark" },
  { name: "Django India", tile: "dark" },
  { name: "GDG on Campus groups", tile: "dark" },
];

// Companies, programmes and institutions that have supported our events.
export const organisations: Partner[] = [
  { name: "Google for Developers", logo: "/partners/google-for-developers.png", href: "https://developers.google.com/" },
  { name: "Paytm AI", logo: "/partners/paytm-ai.png", href: "https://paytm.com/" },
  { name: "InMobi", logo: "/partners/inmobi.svg", href: "https://www.inmobi.com/" },
  { name: "Glance", logo: "/partners/glance.png", href: "https://glance.com/" },
  { name: "JetBrains", logo: "/partners/jetbrains.svg", href: "https://www.jetbrains.com/", mark: true },
  { name: "DigitalOcean", logo: "/partners/digitalocean.svg", href: "https://www.digitalocean.com/", mark: true },
  { name: "MLH", logo: "/partners/mlh.svg", href: "https://mlh.io/" },
  { name: ".xyz", logo: "/partners/xyz.png", href: "https://gen.xyz/" },
  { name: "Commudle", logo: "/partners/commudle.png", href: "https://www.commudle.com/" },
  { name: "Hunto AI", logo: "/partners/hunto-ai.png", href: "https://hunto.ai/", tile: "dark" },
  { name: "SIIC IIT Kanpur", logo: "/partners/siic-iitk.png", href: "https://siicincubator.com/", mark: true },
  { name: "UP Startup Mission", logo: "/partners/startinup.png", href: "https://startinup.up.gov.in/" },
  { name: "Integral University", logo: "/partners/integral-university.png", href: "https://www.iul.ac.in/", mark: true },
  { name: "LPCPS", logo: "/partners/lpcps.png", mark: true },
  { name: "Tikaj", logo: "/partners/tikaj.png", tile: "dark" },
  { name: "UMAGA Edutech", logo: "/partners/umaga.png" },
];

// The eight shown on the home page, in this order.
const HOME = ["Google for Developers", "SIIC IIT Kanpur", "UP Startup Mission", "InMobi", "Paytm AI", "JetBrains", "DigitalOcean", "MLH"];
export const homeOrganisations: Partner[] = HOME.map((name) => organisations.find((o) => o.name === name)).filter(
  (o): o is Partner => Boolean(o)
);
