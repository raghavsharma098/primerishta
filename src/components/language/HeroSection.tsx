import React, { ReactNode } from "react";

import Image from "next/image";

import RegistrationForm from "../RegistrationForm";

import image from "@/images/banner-language.jpg";

type Props = {
  heading?: string | ReactNode;
  subtitle?: string;
  bannerImage?: string;
};

const HeroSection = ({
  heading = (
    <>
      Let Language Connect – <br className="hidden md:block" /> Your Marathi
      Rishta Awaits!
    </>
  ),
  subtitle = "180+ couples found love on Prime Rishta – where language and culture unite hearts.",
  bannerImage = image.src,
}: Props) => {
  return (
    <section className="lg:h-[calc(100dvh-80px-48px)] relative py-6 flex flex-col justify-center px-[var(--padding-mb)]  md:px-20">
      <div className="w-full flex flex-col-reverse md:flex-row gap-8 ">
        {/* Left Content */}
        <div className="flex-1 flex flex-col justify-between items-start gap-4 py-2">
          <h1 className="text-xl lg:text-3xl xl:text-[2.5rem] font-bold text-[#292828] max-md:text-center mb-2 xl:mb-4">
            {heading}
          </h1>
          <p className="text-base lg:text-lg font-tiro-gurmukhi max-md:text-center text-[#696969] italic md:-mt-8 md:max-w-[410px] xl:max-w-[490px]">
            {subtitle}
          </p>
          <RegistrationForm
            className="bg-[#F2F2F2]  shadow-md border border-accent text-[#434343] md:grid md:grid-cols-2 mx-0 mt-2"
            btnClassName="lg:w-full"
            accountForField={{ placeholder: "Select" }}
            phoneField={{ countryCode: "US", label: "Phone number*" }}
          />
        </div>

        {/* Right Image */}
        <div className="relative w-full max-md:h-44 md:aspect-[400/461] md:max-w-[330px] xl:max-w-[380px] 2xl:max-w-[450px] overflow-hidden rounded-[17px] md:rounded-[28px] ">
          <Image
            src={bannerImage}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 544px"
            className="object-cover object-[top_15%_right_0] md:object-center"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
