import Image from "next/image";
import RegistrationForm from "../RegistrationForm";

import image1 from "@/images/banner_images/IT2.jpeg";
import image2 from "@/images/banner_images/enterpreneur2.jpeg";
import useMedia from "use-media";
import {
  Carousel,
  CarouselContent,
  CarouselDotNavigation,
  CarouselItem,
  CarouselApi,
} from "../ui/carousel";
import { ReactNode, useEffect, useState } from "react";

type Props = {
  heading?: string | ReactNode;
  subtitle?: string;
  images?: Array<string>;
};

const HeroSection = ({
  heading = "Let Purpose Meet Partnership – Your Doctor Rishta Awaits!",
  subtitle = "180+ doctors found love on Prime Rishta – where ambition and understanding build lasting bonds.",
  images = [image1.src, image2.src],
}: Props) => {
  const isMobile = useMedia({ maxWidth: 767 });
  const [api, setApi] = useState<CarouselApi | null>(null);
  const delay = 3000;

  if (!images.length) {
    images = [image1.src, image2.src];
  }

  useEffect(() => {
    if (!api) return;

    let interval: NodeJS.Timeout;

    const play = () => {
      interval = setInterval(() => {
        if (!api) return;
        const nextIndex =
          (api.selectedScrollSnap() + 1) % api.scrollSnapList().length;
        api.scrollTo(nextIndex);
      }, delay);
    };

    play();

    return () => {
      clearInterval(interval);
    };
  }, [api]);

  return (
    <section className="px-[var(--padding-mb)] md:px-20 py-6 lg:h-[calc(100dvh-80px-48px)] overflow-hidden flex flex-col justify-center gap-8">
      {isMobile && (
        <Carousel opts={{ loop: true }} setApi={setApi}>
          <CarouselContent>
            {[...images, ...images].map((image, index) => (
              <CarouselItem key={`img-${index}`} className="basis-1/1">
                <div className="relative w-full h-44 overflow-hidden rounded-[17px]">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 544px"
                    className="object-cover"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center items-center gap-4 mt-3 w-full">
            <CarouselDotNavigation className="size-2 [&.selected]:w-10 bg-primary" />
          </div>
        </Carousel>
      )}
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-6 md:gap-8 ">
        {/* Left Content */}
        <div className="flex-1 flex flex-col justify-center gap-4">
          <h1 className="text-xl lg:text-3xl xl:text-[2.5rem] font-bold text-[#292828] max-md:text-center">
            {heading}
          </h1>
          <p className="w-full text-base lg:text-lg max-md:text-center text-[#696969] italic font-tiro-gurmukhi md:max-w-[500px]">
            {subtitle}
          </p>

          {/* Thumbnail Images */}
          <div className="hidden w-full h-full sm:flex flex-col md:flex-row items-end justify-between gap-4 md:gap-8 mt-4">
            {images.map((src, index) => (
              <div
                key={index}
                className="relative w-full aspect-[344/233] md:max-w-[344px] rounded-[12px] overflow-hidden"
              >
                <Image
                  src={src}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}

        <RegistrationForm
          className="bg-[#F2F2F2] shadow-md border xl:py-6 border-accent text-[#434343] md:flex-col flex-1 w-full max-w-[480px] md:gap-6 xl:gap-6"
          btnClassName="lg:w-full"
          accountForField={{ placeholder: "Select" }}
          phoneField={{ countryCode: "US", label: "Phone number*" }}
        />
      </div>
    </section>
  );
};

export default HeroSection;
