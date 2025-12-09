import Image from "next/image";
import RegistrationForm from "../RegistrationForm";

import image1 from "@/images/education1.png";
import { ReactNode } from "react";

type Props = {
  heading?: string | ReactNode;
  subtitle?: string;
  image?: string;
};

const HeroSection = ({
  heading = "Driven Minds, Meaningful Connections – Your MBA Rishta Starts Here!",
  subtitle = "Explore handpicked profiles of qualified MBA graduates. – where ambition meets compatibility.",
  image = image1.src,
}: Props) => {
  if (!image) {
    image = image1.src;
  }
  return (
    <section className="bg-[#FAFCFD] max-md:pb-8 py-5 md:py-2 xl:py-9 max-md:px-[var(--padding-mb)] md:px-12 xl:px-16 lg:h-[calc(100dvh-80px-48px)] flex flex-col justify-center gap-4 lg:gap-6 2xl:gap-8 items-center overflow-hidden">
      <div className="w-full max-w-7xl mx-auto flex flex-col-reverse md:flex-row md:items-center justify-between gap-6 md:gap-8 ">
        {/* Left Content */}
        <div className="flex-1 flex flex-col justify-center">
          <h1 className="w-full text-xl lg:text-3xl xl:text-[2.5rem] font-bold text-[#292828] max-md:text-center mb-2 xl:mb-4 ">
            {heading}
          </h1>
          <p className="text-base lg:text-lg max-md:text-center text-[#696969] italic md:mb-4 xl:mb-6">
            {subtitle}
          </p>
        </div>

        {/* Right Image */}

        <div className=" relative w-full max-md:h-44 md:aspect-[565/368] md:max-w-[410px] xl:max-w-[510px] 2xl:max-w-[565px] overflow-hidden rounded-[17px] md:rounded-[20px] ">
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 544px"
            className="object-cover "
          />
        </div>
      </div>
      <RegistrationForm
        className="bg-white  shadow-md border border-accent text-[#434343] max-w-7xl"
        accountForField={{ placeholder: "Select" }}
        phoneField={{ countryCode: "US", label: "Phone number*" }}
      />
    </section>
  );
};

export default HeroSection;
