import {
  LaptopIcon,
  ChatIcon,
  NetworkIcon,
  ReviewIcon,
  LeftArrowCicleIcon,
  RightArrowCicleIcon,
} from "@/lib/icons";
import React, { Fragment, useRef } from "react";
import CustomSwiper from "./CustomSwiper";
import { SwiperSlide } from "swiper/react";
import { Button } from "./ui/button";
import { NavigationOptions } from "swiper/types";

const Matrics = () => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const matricsData = [
    {
      id: 1,
      icon: (
        <LaptopIcon className="text-secondary w-10 h-10 sm:w-12 sm-h-12 lg:w-14 lg:h-14" />
      ),
      title: "Verified Profiles",
      content:
        "Every Profile is Manually Screened for Genuine and Safe Matchmaking.",
    },
    {
      id: 2,
      icon: (
        <ReviewIcon className="text-secondary w-10 h-10 sm:w-12 sm-h-12 lg:w-14 lg:h-14" />
      ),
      title: "Personalized Matchmaking",

      content:
        "Dedicated Experts Suggest Matches Based on Your Values and Preferences.",
    },
    {
      id: 3,
      icon: (
        <NetworkIcon className="text-secondary w-10 h-10 sm:w-12 sm-h-12 lg:w-14 lg:h-14" />
      ),
      title: "Cultural Compatibility",
      content:
        "Matches aligned with your Religion, Caste, Language, and Family Traditions.",
    },
    {
      id: 4,
      icon: (
        <ChatIcon className="text-secondary w-10 h-10 sm:w-12 sm-h-12 lg:w-14 lg:h-14" />
      ),
      title: "Privacy Protection",
      content:
        "Control Profile Visibility and Communicate Securely with Verified Users Only",
    },
  ];

  return (
    <Fragment>
      {/* visible for md and upper breakpoint */}
      <div className="hidden md:flex font-anek-gurmukhi w-full flex-col items-center py-16">
        <h2 className="text-ms sm:text-xl md:text-3xl font-semibold mb-7">
          Expert Marriage & Matrimonial Services You Can Trust
        </h2>
        <div className="flex max-sm:flex-wrap justify-between gap-8 text-center py-6 max-w-6xl mx-auto px-4">
          {matricsData.map(({ content, icon, id, title }, index) => (
            <Fragment key={id}>
              <div className="flex flex-col items-center gap-3 px-4">
                {/* icon */}
                {icon}
                {/* title */}
                <h3 className="text-lg/tight font-semibold mt-1 max-w-31">
                  {title}
                </h3>
                {/* description */}
                <p className="text-sm text-secondary-foreground">{content}</p>
              </div>
              {index < matricsData.length - 1 ? (
                <div className="hidden sm:block divider w-px bg-[#409C9B]"></div>
              ) : (
                ""
              )}
            </Fragment>
          ))}
        </div>
      </div>
      {/* visible for small breakpoints */}
      <div className="md:hidden relative font-anek-gurmukhi w-full flex flex-col items-center py-16 text-center px-3">
        <Button
          ref={prevRef}
          variant="ghost"
          size="icon"
          className="absolute top-1/2 left-2 rounded-full z-10  cursor-pointer"
        >
          <LeftArrowCicleIcon className="size-5" />
        </Button>
        <Button
          ref={nextRef}
          variant="ghost"
          size="icon"
          className=" absolute top-1/2 right-2 rounded-full z-10 cursor-pointer"
        >
          <RightArrowCicleIcon className="size-5" />
        </Button>
        <h2 className="text-xl font-semibold mb-4 max-w-4/5">
          Expert Marriage & Matrimonial Services You Can Trust
        </h2>
        <div className="w-full">
          <CustomSwiper
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onInit={(swiper) => {
              const navigation = swiper.params.navigation as NavigationOptions;
              navigation.prevEl = prevRef.current;
              navigation.nextEl = nextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }}
          >
            {matricsData.map(({ content, icon, id, title }) => (
              <SwiperSlide key={id}>
                <div className="w-full flex justify-center">
                  <div className="flex flex-col items-center gap-3 px-4 max-w-4/5">
                    {/* icon */}
                    {icon}
                    {/* title */}
                    <h3 className="text-lg/tight font-semibold mt-1">
                      {title}
                    </h3>
                    {/* description */}
                    <p className="text-sm text-secondary-foreground">
                      {content}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </CustomSwiper>
        </div>
      </div>
    </Fragment>
  );
};

export default Matrics;
