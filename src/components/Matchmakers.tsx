import {
  CalendarIcon,
  CoupleIcon,
  ProblemSolvingIcon,
  TimelineIcon,
} from "@/lib/icons";
import businesswoman from "@/images/businesswoman.png";
import Image from "next/image";
import React, { Fragment } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { MoveRight } from "lucide-react";
import Link from "next/link";
import config from "@/lib/config";

const Matchmakers = () => {
  const featuresData = [
    {
      id: 1,
      Icon: CalendarIcon,
      title: "Save Time, Minimize Effort",
      description: "Streamline partner search",
    },
    {
      id: 2,
      Icon: CoupleIcon,
      title: "Verified Matches",
      description: "Genuine, trusted profiles only.",
    },
    {
      id: 3,
      Icon: ProblemSolvingIcon,
      title: "Expert Guidance",
      description: "Help from real matchmakers.",
    },
    {
      id: 4,
      Icon: TimelineIcon,
      title: "Tailored Preferences",
      description: "Matches that suit you best.",
    },
  ];
  return (
    <Fragment>
      <div className="hidden md:flex justify-center w-full pr-14 py-12">
        <div className="w-full flex md:max-w-6xl">
          {/* left section */}
          <div className="w-full sm:flex flex-col justify-center items-center">
            <Image
              alt=""
              src={businesswoman}
              className="object-container object-top w-96 h-109"
              width={384}
              height={434}
            />
            <Link href={config.SIGNUP_URI} target="_blank">
              <Button className="mt-8 px-16 py-5 pt-7 text-lg font-bold text-white rounded-lg cursor-pointer">
                <span className="flex gap-3.5">
                  Register Now
                  <MoveRight className="size-6" />
                </span>
              </Button>
            </Link>
          </div>
          {/* right section */}

          <div className="w-full">
            <h2 className="text-[32px] font-bold leading-13 lg:pr-3">
              Get{" "}
              <span className="-ml-1 pl-5 pr-3 pt-[6px] rounded-2xl text-white bg-[radial-gradient(circle,_#E76FB6_0%,_#BF0072_100%)]">
                personalized
              </span>{" "}
              match making with the help of our{" "}
              <span className="-ml-1 pl-5 pr-3 pt-[6px] rounded-2xl text-white bg-[radial-gradient(circle,_#E76FB6_0%,_#BF0072_100%)]">
                Matchmakers
              </span>
            </h2>
            <div className="grid grid-cols-2 gap-5 mt-8">
              {featuresData.map(({ description, Icon, id, title }) => (
                <Card
                  key={id}
                  className="p-0 shadow-md bg-[#FBFBFB] border border-[#F2F2F2]"
                >
                  <CardContent className="px-4 py-5 xl:py-5.5 max-xl:text-center max-xl:flex max-xl:flex-col max-xl:items-center">
                    <Icon className="h-18 w-18" />
                    <h3 className="text-xl font-semibold text-[#242424] mt-2 max-xl:px-4 xl:mt-4">
                      {title}
                    </h3>
                    <p className=" text-sm xl:text-base font-medium text-[#676767] leading-[20px]">
                      {description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* mobile view */}
      <div className="md:hidden flex flex-col justify-center w-full py-4 px-3 text-center">
        <h2 className="text-[24px] font-semibold leading-8 px-5.5 sm:px-0">
          Get{" "}
          <span className="-ml-1 pl-5 pr-3 pt-[6px] rounded-2xl text-white bg-[radial-gradient(circle,_#E76FB6_0%,_#BF0072_100%)]">
            personalized
          </span>{" "}
          match making with the help of our{" "}
          <span className="-ml-1 pl-5 pr-3 pt-[6px] rounded-2xl text-white bg-[radial-gradient(circle,_#E76FB6_0%,_#BF0072_100%)]">
            Matchmakers
          </span>
        </h2>
        <div className="flex justify-center mt-8 bg-[linear-gradient(to_bottom,_#ffffff_0%,_#FFD9BB_100%)] rounded-[30px] ">
          <Image
            alt=""
            src={businesswoman}
            className="object-container object-top w-67.5 h-76 -mb-1.5"
            width={270}
            height={304}
          />
        </div>
        <div className="mt-7 grid grid-cols-2 gap-4">
          {featuresData.map(({ Icon, id, title, description }) => (
            <Card
              key={id}
              className="shadow-md bg-[#FBFBFB] border border-[#F2F2F2]"
            >
              <CardContent className="flex flex-col items-center">
                <Icon className="h-11 w-11 sm:h-14 sm:w-14" />
                <h2 className="w-26 sm:w-full text-[15px] font-semibold text-[#242424] mt-3.5 leading-5.5">
                  {title}
                </h2>
                <p className="hidden sm:block text-sm xl:text-base font-medium text-[#676767] leading-[20px]">
                  {description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        <Link href={config.SIGNUP_URI} target="_blank">
          <Button className=" mt-8 px-16 py-5 pt-7 text-lg font-bold text-white rounded-lg cursor-pointer">
            <span className="flex gap-3.5">
              Register Now
              <MoveRight className="size-6" />
            </span>
          </Button>
        </Link>
      </div>
    </Fragment>
  );
};

export default Matchmakers;
