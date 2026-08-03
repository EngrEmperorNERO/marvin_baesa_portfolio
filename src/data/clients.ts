import artOfTouch from "@/assets/clients/art-of-touch.png";
import atlas from "@/assets/clients/atlas.png";
import bfSolutions from "@/assets/clients/bf-solutions.png";
import bmc from "@/assets/clients/bmc.png";
import cabinCollective from "@/assets/clients/cabin-collective.png";
import gtEcom from "@/assets/clients/gt-ecom.jpeg";
import maison from "@/assets/clients/maison.png";
import martineLaw from "@/assets/clients/martine-law.jpg";
import mcr from "@/assets/clients/mcr.png";
import mediaBrandConsulting from "@/assets/clients/media-brand-consulting.png";
import stateAndLiberty from "@/assets/clients/state-and-liberty.jpeg";
import taukSolutions from "@/assets/clients/tauk-solutions.png";
import tbd from "@/assets/clients/tbd.png";
import upwellness from "@/assets/clients/upwellness.png";
import type { Client } from "@/types/portfolio";

export const clients: Client[] = [
  { id: "bf-solutions", order: 1, name: "BF Solutions", logo: bfSolutions },
  { id: "bmc", order: 2, name: "BMC", logo: bmc },
  { id: "martine-law", order: 3, name: "Martine Law", logo: martineLaw },
  { id: "mcr-labs", order: 4, name: "MCR Labs", logo: mcr },
  { id: "media-brand-consulting", order: 5, name: "Media Brand Consulting", logo: mediaBrandConsulting },
  { id: "upwellness", order: 6, name: "UpWellness", logo: upwellness },
  { id: "tauk-solutions", order: 7, name: "TAUK Solutions", logo: taukSolutions },
  { id: "cabin-collective", order: 8, name: "Cabin Collective", logo: cabinCollective },
  { id: "tbd", order: 9, name: "TBD", logo: tbd },
  { id: "gt-ecom", order: 10, name: "GT Ecom", logo: gtEcom },
  { id: "art-of-touch-massage", order: 11, name: "Art of Touch Massage", logo: artOfTouch },
  { id: "state-and-liberty", order: 12, name: "State & Liberty", logo: stateAndLiberty },
  { id: "atlas-residential", order: 13, name: "Atlas Residential", logo: atlas },
  { id: "maison-digital", order: 14, name: "Maison Digital", logo: maison },
];
