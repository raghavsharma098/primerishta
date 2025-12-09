import React, { ReactNode, useEffect, useState } from "react";
import Image from "next/image";
import RegistrationForm from "../RegistrationForm";

import religionImage4 from "@/images/jinu-and-alex-kerala.png";
import religionImage1 from "@/images/religion-img1.jpg";
import religionImage2 from "@/images/religion-img2.jpg";
import religionImage3 from "@/images/religion-img3.jpg";

type Props = {
  heading?: string | ReactNode;
  subtitle?: string;
  images?: Array<string>;
};

const HeroSection = ({
  heading = "Let Faith Lead the Way – Your Rishta Awaits!",
  subtitle = "500+ couples have found their life partners through Prime Rishta – where shared values meet lasting love.",
  images = [
    religionImage1.src,
    religionImage2.src,
    religionImage3.src,
    religionImage4.src,
  ],
}: Props) => {
  const [startIndex, setStartIndex] = useState(0);
  const [compactIndex, setCompactIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % images.length);
      setCompactIndex(() => Math.floor(Math.random() * images.length));
    }, 2000);
    return () => clearInterval(interval);
  }, [images.length]);

  const currentImages = [
    images[startIndex % images.length],
    images[(startIndex + 2) % images.length],
    images[(startIndex + 1) % images.length],
  ];

  return (
    <section className="bg-white max-md:pb-8 py-4 md:py-2 xl:py-9 max-md:px-[var(--padding-mb)] md:px-12 xl:px-16 lg:h-[calc(100dvh-80px-48px)] flex flex-col justify-around gap-4 lg:gap-6 2xl:gap-8 items-center overflow-hidden">
      <div className="w-full max-w-7xl mx-auto flex flex-col-reverse md:flex-row md:items-end gap-6 md:gap-8">
        {/* Left Content */}
        <div className="flex-1 flex flex-col justify-center max-md:px-6 ">
          <h1 className="text-lg md:xl lg:text-3xl xl:text-[2.5rem] font-bold text-[#292828] max-md:text-center mb-2 xl:mb-4">
            {heading}
          </h1>
          <p className="text-sm md:base lg:text-lg max-md:text-center text-[#696969] italic md:mb-4 xl:mb-6">
            {subtitle}
          </p>

          {/* Thumbnail Images */}
          <div className="hidden w-full sm:flex items-end justify-between gap-4">
            {currentImages.map((src, index) => (
              <div
                key={index}
                className="relative w-full h-12 md:h-16 lg:h-22 xl:h-28 max-w-44 max-h-[114] rounded-[12px] overflow-hidden"
              >
                <Image
                  src={src}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 w-full h-full ">
          <div className=" relative w-full h-44 md:h-[12rem] lg:h-[16rem] xl:h-[19rem] 2xl:h-[21.3125rem] overflow-hidden rounded-[17px] md:rounded-[28px]">
            <Image
              src={images[compactIndex]}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 544px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
      <RegistrationForm
        className="bg-[#F2F2F2]  shadow-md border border-accent text-[#434343] "
        accountForField={{ placeholder: "Select" }}
        phoneField={{ countryCode: "US", label: "Phone number*" }}
      />
    </section>
  );
};

export default HeroSection;
