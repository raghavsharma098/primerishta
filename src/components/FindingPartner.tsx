import React from "react";
import { FindindPartnerIcon, FindindPartnerVerticalIcon } from "@/lib/icons";
import { Button } from "./ui/button";

const FindingPartner = () => {
  const steps = [
    {
      title: "01. Register",
      description: "Register with Prime Rishta for FREE and get started",
    },
    {
      title: "02. Fill your details",
      description: "Fill necessary details to help us know you better",
    },
    {
      title: "03. Instant Assistance",
      description: "Get instant call from matchmaker for details",
    },
    {
      title: "04. Handpicked matches",
      description: "Get handpicked matches personalized for you",
    },
  ];
  return (
    <div className="flex flex-col relative px-4 py-8 md:px-0">
      <div className="flex flex-col items-center w-full">
        <h2 className="text-2xl md:text-4xl font-semibold text-primary-foreground text-center z-10">
          Finding a partner made Easy
        </h2>
        <div className="flex md:flex-col md:items-center max-md:gap-6 max-md:-mt-8 ">
          {/* for web */}
          <FindindPartnerIcon className="hidden md:block w-full h-auto md:-mt-16 lg:-mt-20 xl:-mt-26 z-0" />
          {/* for mobile */}
          <FindindPartnerVerticalIcon className="md:hidden h-[500px] w-auto -ml-2.5" />
          <div
            className="flex flex-col md:flex-row justify-between 
         w-full md:w-[85%] relative z-10 mt-16 md:-mt-[5vw] pb-6"
          >
            {steps.map(({ description, title }) => (
              <div
                key={title}
                className="flex w-full md:w-[22%] flex-col justify-baseline items-start md:items-center md:text-center gap-1.5 md:gap-4"
              >
                <h3 className="text-base md:text-[22px] font-semibold text-[#434343]">
                  {title}
                </h3>
                <p className="text-[14px] md:text-lg text-[#434343] md:px-4">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <Button className="z-10 mt-8 md:mt-8 px-11 py-5 pt-7 text-lg text-center font-bold text-white rounded-lg bg-[#BF0072]  md:bg-linear-to-r from-[#BF0072] to-[#C64B94] w-full md:max-w-[263px] hover:bg-[#9c005d] transition-colors cursor-pointer">
          Get Started
        </Button>
      </div>
    </div>
  );
};

export default FindingPartner;
