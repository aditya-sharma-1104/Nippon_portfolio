import model1_01 from "../assets/model/model1/DSC_0051.webp";
import model1_02 from "../assets/model/model1/DSC_0052.webp";
import model1_03 from "../assets/model/model1/DSC_0055.webp";
import model1_04 from "../assets/model/model1/DSC_0084.webp";
import model1_05 from "../assets/model/model1/DSC_0085.webp";
import model1_06 from "../assets/model/model1/DSC_0086.webp";

import model2_01 from "../assets/model/model2/DSC06368.webp";
import model2_02 from "../assets/model/model2/DSC06369.webp";
import model2_03 from "../assets/model/model2/DSC06370.webp";
import model2_04 from "../assets/model/model2/DSC06372.webp";
import model2_05 from "../assets/model/model2/IMG_8089.webp";
import model2_06 from "../assets/model/model2/IMG_8091.webp";

import model3_01 from "../assets/model/model3/_DSC0023.webp";
import model3_02 from "../assets/model/model3/_DSC0036.webp";
import model3_03 from "../assets/model/model3/_DSC0053.webp";
import model3_04 from "../assets/model/model3/_DSC0066.webp";
import model3_05 from "../assets/model/model3/_DSC0080.webp";
import model3_06 from "../assets/model/model3/_DSC0082.webp";
import model3_07 from "../assets/model/model3/_DSC0154.webp";
import model3_08 from "../assets/model/model3/_DSC0185.webp";

import model4_01 from "../assets/model/model4/DSC09105.webp";
import model4_02 from "../assets/model/model4/DSC09115.webp";
import model4_03 from "../assets/model/model4/DSC09124.webp";
import model4_04 from "../assets/model/model4/DSC09125.webp";
import model4_05 from "../assets/model/model4/DSC09129.webp";
import model4_06 from "../assets/model/model4/DSC09131.webp";
import model4_07 from "../assets/model/model4/DSC09134.webp";
import model4_08 from "../assets/model/model4/DSC09148.webp";
import model4_09 from "../assets/model/model4/DSC09153.webp";

export interface CategoryPhoto {
  number: string;
  src: string;
  title: string;
  meta: string;
  alt: string;
}

export const model1Photos: CategoryPhoto[] = [
  {
    number: "01",
    src: model1_01,
    title: "MODEL 1",
    meta: "EDITORIAL · PORTRAIT",
    alt: "Portrait of a model in a red gown",
  },
  {
    number: "02",
    src: model1_02,
    title: "MODEL 1",
    meta: "EDITORIAL · PORTRAIT",
    alt: "Model posing in a dramatic editorial frame",
  },
  {
    number: "03",
    src: model1_03,
    title: "MODEL 1",
    meta: "EDITORIAL · PORTRAIT",
    alt: "Model in a strong portrait composition",
  },
  {
    number: "04",
    src: model1_04,
    title: "MODEL 1",
    meta: "EDITORIAL · CLOSE FRAME",
    alt: "Close portrait of a model",
  },
  {
    number: "05",
    src: model1_05,
    title: "MODEL 1",
    meta: "EDITORIAL · CLOSE FRAME",
    alt: "Close-up portrait of a model under studio light",
  },
  {
    number: "06",
    src: model1_06,
    title: "MODEL 1",
    meta: "EDITORIAL · FULL FRAME",
    alt: "Model walking through a full-frame editorial shot",
  },
];

export const model2Photos: CategoryPhoto[] = [
  { number: "01", src: model2_01, title: "URFI JAVED", meta: "EDITORIAL · STUDY", alt: "Model two portrait in a studio editorial look" },
  { number: "02", src: model2_02, title: "URFI JAVED", meta: "EDITORIAL · STUDY", alt: "Model two in a striking editorial pose" },
  { number: "03", src: model2_03, title: "URFI JAVED", meta: "EDITORIAL · STUDY", alt: "Model two in a moody portrait frame" },
  { number: "04", src: model2_04, title: "URFI JAVED", meta: "EDITORIAL · STUDY", alt: "Model two featured in a clean portrait composition" },
  { number: "05", src: model2_05, title: "URFI JAVED", meta: "EDITORIAL · STUDY", alt: "Model two in a close editorial portrait" },
  { number: "06", src: model2_06, title: "URFI JAVED", meta: "EDITORIAL · STUDY", alt: "Model two in a cinematic portrait composition" },
];

export const model3Photos: CategoryPhoto[] = [
  { number: "01", src: model3_01, title: "NIKITA YADAV", meta: "EDITORIAL · PORTRAIT", alt: "Model three portrait in a refined editorial frame" },
  { number: "02", src: model3_02, title: "NIKITA YADAV", meta: "EDITORIAL · PORTRAIT", alt: "Model three in a soft cinematic portrait" },
  { number: "03", src: model3_03, title: "NIKITA YADAV", meta: "EDITORIAL · PORTRAIT", alt: "Model three captured in a dramatic studio composition" },
  { number: "04", src: model3_04, title: "NIKITA YADAV", meta: "EDITORIAL · PORTRAIT", alt: "Model three in a close sculptural portrait" },
  { number: "05", src: model3_05, title: "NIKITA YADAV", meta: "EDITORIAL · PORTRAIT", alt: "Model three in a clean editorial mood" },
  { number: "06", src: model3_06, title: "NIKITA YADAV", meta: "EDITORIAL · PORTRAIT", alt: "Model three portrait with subtle movement" },
  { number: "07", src: model3_07, title: "NIKITA YADAV", meta: "EDITORIAL · PORTRAIT", alt: "Model three in a minimalist editorial study" },
  { number: "08", src: model3_08, title: "NIKITA YADAV", meta: "EDITORIAL · PORTRAIT", alt: "Model three in a final portrait frame" },
];

export const model4Photos: CategoryPhoto[] = [
  { number: "01", src: model4_01, title: "LAQSHAY KAPOOR", meta: "EDITORIAL · CAMPAIGN", alt: "Model four in a campaign-style portrait" },
  { number: "02", src: model4_02, title: "LAQSHAY KAPOOR", meta: "EDITORIAL · CAMPAIGN", alt: "Model four in a striking portrait composition" },
  { number: "03", src: model4_03, title: "LAQSHAY KAPOOR", meta: "EDITORIAL · CAMPAIGN", alt: "Model four in a refined editorial pose" },
  { number: "04", src: model4_04, title: "LAQSHAY KAPOOR", meta: "EDITORIAL · CAMPAIGN", alt: "Model four captured in a cinematic studio frame" },
  { number: "05", src: model4_05, title: "LAQSHAY KAPOOR", meta: "EDITORIAL · CAMPAIGN", alt: "Model four portrait with strong contrast" },
  { number: "06", src: model4_06, title: "LAQSHAY KAPOOR", meta: "EDITORIAL · CAMPAIGN", alt: "Model four in a polished visual campaign frame" },
  { number: "07", src: model4_07, title: "LAQSHAY KAPOOR", meta: "EDITORIAL · CAMPAIGN", alt: "Model four portrait with controlled styling" },
  { number: "08", src: model4_08, title: "LAQSHAY KAPOOR", meta: "EDITORIAL · CAMPAIGN", alt: "Model four in movement against a minimal backdrop" },
  { number: "09", src: model4_09, title: "LAQSHAY KAPOOR", meta: "EDITORIAL · CAMPAIGN", alt: "Model four closing portrait in a campaign series" },
];

export const modelCollections = [
  { id: "model-1", number: "01", name: "ARPITA", photos: model1Photos },
  { id: "model-2", number: "02", name: "URFI JAVED", photos: model2Photos },
  { id: "model-3", number: "03", name: "NIKITA YADAV", photos: model3Photos },
  { id: "model-4", number: "04", name: "LAQSHAY KAPOOR", photos: model4Photos },
] as const;

export const modelPhotos = model1Photos;

export const concertPhotos: CategoryPhoto[] = [
  {
    number: "01",
    src: model1_01,
    title: "CONCERT 01",
    meta: "LIVE PERFORMANCE · STAGE",
    alt: "Singer performing under blue stage lights",
  },
  {
    number: "02",
    src: model1_02,
    title: "CONCERT 02",
    meta: "LIVE PERFORMANCE · STAGE",
    alt: "Performer captured in motion on stage",
  },
  {
    number: "03",
    src: model1_03,
    title: "CONCERT 03",
    meta: "LIVE PERFORMANCE · STAGE",
    alt: "Stage portrait of a live performer",
  },
];

export const commercialPhotos: CategoryPhoto[] = [
  {
    number: "01",
    src: model1_04,
    title: "COMMERCIAL 01",
    meta: "BRAND · CAMPAIGN",
    alt: "Commercial portrait in a cinematic campaign setup",
  },
  {
    number: "02",
    src: model1_05,
    title: "COMMERCIAL 02",
    meta: "BRAND · CAMPAIGN",
    alt: "Campaign portrait with striking light and composition",
  },
  {
    number: "03",
    src: model1_06,
    title: "COMMERCIAL 03",
    meta: "BRAND · CAMPAIGN",
    alt: "Brand frame highlighting texture and movement",
  },
];

export const momentsPhotos: CategoryPhoto[] = [
  {
    number: "01",
    src: model1_01,
    title: "MOMENT 01",
    meta: "STORY · EVERYDAY",
    alt: "Candid moment captured in a quiet portrait",
  },
  {
    number: "02",
    src: model1_03,
    title: "MOMENT 02",
    meta: "STORY · EVERYDAY",
    alt: "A personal moment shown through cinematic framing",
  },
  {
    number: "03",
    src: model1_06,
    title: "MOMENT 03",
    meta: "STORY · EVERYDAY",
    alt: "A moment between stillness and movement",
  },
];

export const categoryRoutes = {
  model: "/model",
  concert: "/concert",
  commercial: "/commercial",
  moments: "/moments",
} as const;
