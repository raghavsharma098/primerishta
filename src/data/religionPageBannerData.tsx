// Default Images
import image1 from "@/images/us-img1.jpg";
import image2 from "@/images/us-img2.jpg";
import image4 from "@/images/us-img4.jpg";

import religionImage4 from "@/images/jinu-and-alex-kerala.png";
import religionImage1 from "@/images/religion-img1.jpg";
import religionImage2 from "@/images/religion-img2.jpg";
import religionImage3 from "@/images/religion-img3.jpg";

import hindu1 from "@/images/banner_images/hindu1.jpeg";
import hindu2 from "@/images/banner_images/hindu2.jpeg";
import hindu3 from "@/images/banner_images/hindu3.jpeg";
import hindu4 from "@/images/banner_images/hindu4.jpeg";
import hindu5 from "@/images/banner_images/hindu5.jpeg";

import muslim1 from "@/images/banner_images/muslim1.jpeg";
import muslim2 from "@/images/banner_images/muslim2.jpeg";
import muslim3 from "@/images/banner_images/muslim3.jpeg";
import muslim4 from "@/images/banner_images/muslim4.jpeg";

import sikh1 from "@/images/banner_images/sikh1.jpeg";
import sikh2 from "@/images/banner_images/sikh2.jpeg";
import sikh3 from "@/images/banner_images/sikh3.jpeg";
import sikh4 from "@/images/banner_images/sikh4.jpeg";

import parsi1 from "@/images/banner_images/parsi1.jpeg";
import parsi2 from "@/images/banner_images/parsi2.jpeg";
import parsi3 from "@/images/banner_images/parsi3.jpeg";
import parsi4 from "@/images/banner_images/parsi4.jpeg";

import buddh1 from "@/images/banner_images/buddh1.jpeg";
import buddh2 from "@/images/banner_images/buddh2.jpeg";
import buddh3 from "@/images/banner_images/buddh3.jpeg";
import buddh4 from "@/images/banner_images/buddh4.jpeg";

interface IBanner {
  religion: string;
  image: string[];
  compactImages: string[];
}

export const bannerImages: IBanner[] = [
  {
    religion: "hindu",
    image: [hindu1.src, hindu2.src, hindu3.src, hindu4.src, hindu5.src],
    compactImages: [hindu1.src, hindu3.src, hindu4.src, hindu2.src, hindu5.src],
  },
  {
    religion: "muslim",
    image: [muslim1.src, muslim2.src, muslim3.src, muslim4.src],
    compactImages: [
      muslim1.src,
      muslim3.src,
      muslim4.src,
      muslim2.src,
      muslim4.src,
    ],
  },
  {
    religion: "sikh",
    image: [sikh1.src, sikh2.src, sikh3.src, sikh4.src],
    compactImages: [sikh1.src, sikh2.src, sikh3.src, sikh4.src],
  },
  {
    religion: "christian",
    image: [
      religionImage1.src,
      religionImage2.src,
      religionImage3.src,
      religionImage4.src,
    ],
    compactImages: [religionImage4.src, image1.src, image2.src, image4.src],
  },
  {
    religion: "jain",
    image: [
      religionImage1.src,
      religionImage2.src,
      religionImage3.src,
      religionImage4.src,
    ],
    compactImages: [religionImage4.src, image1.src, image2.src, image4.src],
  },
  {
    religion: "parsi",
    image: [parsi1.src, parsi2.src, parsi3.src, parsi4.src],
    compactImages: [parsi1.src, parsi2.src, parsi3.src, parsi4.src],
  },
  {
    religion: "buddh",
    image: [buddh1.src, buddh2.src, buddh3.src, buddh4.src],
    compactImages: [buddh1.src, buddh2.src, buddh3.src, buddh4.src],
  },
];
