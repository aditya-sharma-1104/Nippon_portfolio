import live01 from "../assets/optimized/urfi.webp";
import live02 from "../assets/optimized/l.webp";
import live03 from "../assets/optimized/amaal.webp";
import live04 from "../assets/optimized/Kalish.webp";
import live05 from "../assets/optimized/shradha.webp";

export interface Photo {
  number: string;
  title: string;
  meta: string;
  camera: string;
  src: string;
  alt: string;
}

export const photos: Photo[] = [
  {
    number: "01",
    title: "Urfi Javed",
    meta: "LIVE PERFORMANCE · STAGE",
    camera: "LIVE · FRAME 01",
    src: live01,
    alt: "Singer performing under blue stage lights",

  },
  {
    number: "02",
    title: "Laqshya Kapoor",
    meta: "LIVE PERFORMANCE · STAGE",
    camera: "LIVE · FRAME 01",
    src: live02,
    alt: "Singer performing under blue stage lights",

  },
  {
    number: "03",
    title: "AMAAL MALLIK",
    meta: "LIVE PERFORMANCE · STAGE",
    camera: "LIVE · FRAME 01",
    src: live03,
    alt: "Singer performing under blue stage lights",
  },
  {
    number: "04",
    title: "KAILASH KHER",
    meta: "LIVE PERFORMANCE · STAGE",
    camera: "LIVE · FRAME 02",
    src: live04,
    alt: "Kailash Kher performing live on stage",
  },
  {
    number: "05",
    title: "SHRADHA",
    meta: "LIVE PERFORMANCE · STAGE",
    camera: "LIVE · FRAME 03",
    src: live05,
    alt: "Singer performing live on stage",
  },
];