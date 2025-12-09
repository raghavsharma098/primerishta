import bihari from "@/images/banner_images/bihari1.jpeg";
import bengali from "@/images/banner_images/bengali1.jpeg";
import kannada from "@/images/banner_images/kannada1.jpeg";
import gujarati from "@/images/banner_images/gujarati1.jpeg";
import rajasthani from "@/images/banner_images/rajasthani1.jpeg";
import marathi from "@/images/banner_images/marathi1.jpeg";
import oriya from "@/images/banner_images/oriya1.jpeg";
import malayalam from "@/images/banner_images/malayalam1.jpeg";

interface IBanner {
  language: string;
  image: string;
}

export const languageBannerImages: IBanner[] = [
  {
    language: "bihari",
    image: bihari.src,
  },
  {
    language: "bengali",
    image: bengali.src,
  },
  {
    language: "kannada",
    image: kannada.src,
  },
  {
    language: "gujarati",
    image: gujarati.src,
  },
  {
    language: "rajasthani",
    image: rajasthani.src,
  },
  {
    language: "marathi",
    image: marathi.src,
  },
  {
    language: "oriya",
    image: oriya.src,
  },
  {
    language: "malayalam",
    image: malayalam.src,
  },
];
