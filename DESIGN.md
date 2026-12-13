# UPAI Labs design

upailabs.org is the front door for funders, partners and supporters. People who
want to learn or build go to the wing sites: aicommunity.lucknow.dev and
lucknowai.github.io. The pages share their look with the Lucknow AI Labs site.

## Words

- **Chapter**: a city. Lucknow is chapter 1. Each chapter has both wings.
- **Community wing**: AI Community [City]. Awareness sessions, workshops,
  events and hackathons, open to anyone.
- **Research and development wing**: [City] AI Labs. Research, open source and
  mentorship.
- **Partner community**: an independent group we run events with, such as
  GDG Lucknow or CIC Lucknow. Never shown as ours.
- **AI leads** every headline and everything Lucknow AI Labs does. Add "and
  technology" only where the work goes wider: the Foundation's description, the
  community wing, campus sessions and mentorship. "Ecosystem" appears once, in
  the vision. The short "tech" belongs on community channels, not this site.
- Sentence case, plain verbs, no capital-letter labels. Write "UPAI Labs" with
  UPAI in capitals.

## Colour: each one has one job

| Token | Value | Use |
|---|---|---|
| Black | `#000000` | Every page |
| White | `#FFFFFF` | Headings, main buttons, the Foundation |
| Grey text | `text-white/75` (about #BDBDBD) | Body text |
| Line | `border-white/10`, `#2A2A2A` | Borders and dividers |
| Gold, `community` | `#FFCC33` | The community wing only |
| Blue, `labs` | `#2662D9`, text `#7DA2F5` | The research and development wing only |

Gold and blue together mark a chapter. An outline marks a partner community.
Grey (`#262626`) marks a city we have not reached yet.

## Type

Plus Jakarta Sans for headings (800, 700), Inter for text (400, 600), both
self-hosted in `app/fonts`. Body text is 15 to 18px with line height 1.55 to
1.65, kept under 80 characters a line.

| Use | Size |
|---|---|
| Home title | 104px, 800, tracking -0.03em |
| Page title | 56 to 64px, 800 |
| Section heading | 36 to 40px, 700 |
| Small section heading | 22px, 700 |
| Lead paragraph | 18 to 21px |

## Layout

Content is at most 1176px wide: the `container` is 1240px with 32px either
side. Sections are separated by a 1px line and 56 to 72px of space. Side by
side blocks stack in reading order on a phone.

## Shape

The hexagon is the one shape: the hero honeycomb, the map of Uttar Pradesh, the
map of how we are organised, step numbers and small markers (`HexMark`). Cards
use a 14 to 16px radius; buttons are fully round.

## Components

- Buttons: one white button per section for the main action, an outline for the
  second, a gold outline only for joining the community wing.
- Links are underlined; a ↗ means the link opens another site.
- Logo tiles: white for most logos, dark (`#111`) for logos made for dark
  backgrounds and for partners without a logo.

## Imagery

- Hero: a honeycomb of Uttar Pradesh landmarks and our own events.
- Above the footer: a line drawing of Uttar Pradesh from west to east, Noida to
  Sarnath, with Lucknow in the middle (`public/up-panorama.svg`). One grey line,
  no wing colours. Each chapter's own sites show their city instead.
- Home: Uttar Pradesh as a honeycomb with Lucknow lit (`public/up-hexmap.svg`),
  drawn from the Natural Earth state outline, which is in the public domain.
  A new chapter lights its own city.
- Real community photos; no stock pictures of people.
