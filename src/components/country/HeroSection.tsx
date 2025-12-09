import React, { ReactNode } from "react";

import image1 from "@/images/us-img1.jpg";
import image2 from "@/images/us-img2.jpg";
import image3 from "@/images/us-img3.jpg";
import image4 from "@/images/us-img4.jpg";
import image5 from "@/images/us-img5.png";
import image6 from "@/images/us-img6.jpg";
import image7 from "@/images/us-img7.png";
import image8 from "@/images/us-img8.jpg";
import Image from "next/image";
import Link from "next/link";
import { MoveUpRight } from "lucide-react";
import RegistrationForm from "../RegistrationForm";

type Props = {
  heading: string | ReactNode;
  content: string;
};

const HeroSection = ({ heading, content }: Props) => {
  const images = [
    image1,
    image2,
    image3,
    image4,
    image5,
    image6,
    image7,
    image8,
  ];
  return (
    <section className="bg-[#FAFCFD] relative max-md:pb-8 py-4 md:py-2 xl:py-9 max-md:px-[var(--padding-mb)] md:px-12 xl:px-16 w-full h-full flex flex-col justify-around gap-4 2xl:gap-8 items-center lg:h-[calc(100dvh-80px-48px)] ">
      <div className="flex flex-col-reverse md:flex-row items-center gap-6 w-full ">
        {/* right section */}
        <div className="w-full flex flex-col gap-4 md:gap-8 max-md:text-center max-md:px-8 ">
          <h1 className="text-xl md:text-3xl xl:text-[40px] font-bold text-[#292828]">
            {heading}
          </h1>
          <p className="text-base md:text-lg italic text-[#696969] w-full md:max-w-[65%] font-tiro-gurmukhi">
            {content}
          </p>
        </div>
        {/* left section */}
        <div className="relative w-full h-full grid grid-cols-3 lg:grid-cols-4 gap-2 xl:gap-3 2xl:gap-4">
          {images.map((img, index) => (
            <div
              key={index}
              className={`w-full h-full aspect-square ${
                index >= 6 ? "hidden lg:block" : ""
              }`}
            >
              <Image
                src={img}
                alt=""
                width={155}
                height={156}
                className="object-cover object-center w-full h-full rounded-lg"
              />
            </div>
          ))}
          <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center">
            <Link
              href={"/stories"}
              className="flex gap-2 items-center bg-white rounded-[12px] md:text-base italic text-[#4F83DD] py-1.5 pt-2 px-3 md:px-6.5 border border-[#E2EDFF] font-tiro-gurmukhi shadow-md"
            >
              View Success Stories <MoveUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
      <RegistrationForm
        className="bg-accent md:bg-white shadow-md border border-accent text-[#434343] "
        accountForField={{ placeholder: "Select" }}
        phoneField={{ countryCode: "US", label: "Phone number*" }}
      />
    </section>
  );
};

export default HeroSection;
