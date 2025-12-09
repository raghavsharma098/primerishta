import {
  CalendarIcon,
  CoupleIcon,
  ProblemSolvingIcon,
  TimelineIcon,
} from "@/lib/icons";
import businesswoman from "@/images/businesswoman.png";
import bgScreen from "@/images/bg-screen.png";
import Image from "next/image";
import React, { Fragment, ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";
import useMedia from "use-media";
import Link from "next/link";
import config from "@/lib/config";

const MatchmakersUs = ({
  heading = (
    <>
      Get Personalized <span className="text-primary">Matchmaking</span>{" "}
      Services with our <span className="text-primary">Expert Matchmakers</span>
    </>
  ),
}: {
  heading?: string | ReactNode;
}) => {
  const isMobile = useMedia({ maxWidth: 767 });
  const featuresDataWeb = [
    {
      id: 1,
      Icon: CalendarIcon,
      title: "Saves Your Time",
      description: "",
    },
    {
      id: 2,
      Icon: CoupleIcon,
      title: "Guaranteed Matches",
      description: "",
    },
    {
      id: 3,
      Icon: ProblemSolvingIcon,
      title: "Minimizes Effort",
      description: "",
    },
  ];
  const featuresDataMobile = [
    {
      id: 1,
      Icon: CalendarIcon,
      title: "Save Time, Minimize Effort",
      description: "Streamline partner search",
    },
    {
      id: 2,
      Icon: CoupleIcon,
      title: "Verified Matches for you",
      description: "Genuine, trusted profiles only.",
    },
    {
      id: 3,
      Icon: ProblemSolvingIcon,
      title: "Expert Guidance anytime",
      description: "Help from real matchmakers.",
    },
    {
      id: 4,
      Icon: TimelineIcon,
      title: "Tailored with your Preferences",
      description: "Matches that suit you best.",
    },
  ];

  return (
    <Fragment>
      {/* mobile view */}
      {isMobile ? (
        <div className="md:hidden flex flex-col justify-center w-full py-10 px-3 text-center">
          <h2
            className="text-xl font-semibold px-5"
            dangerouslySetInnerHTML={{ __html: heading || "" }}
          />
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
            {featuresDataMobile.map(({ Icon, id, title }) => (
              <Card
                key={id}
                className="shadow-md bg-[#FBFBFB] border border-[#F2F2F2]"
              >
                <CardContent className="flex flex-col items-center">
                  <Icon className="h-11 w-11 sm:h-14 sm:w-14" />
                  <h2 className="w-full text-[15px] font-semibold text-[#242424] mt-3.5">
                    {title}
                  </h2>
                </CardContent>
              </Card>
            ))}
          </div>
          <Link href={config.SIGNUP_URI} target="_blank">
            <Button className="mt-8 px-16 py-5 pt-7 text-[15px] font-semibold text-white rounded-lg cursor-pointer">
              <span className="flex gap-3.5">
                Register Now
                <MoveRight className="size-5" />
              </span>
            </Button>
          </Link>
        </div>
      ) : (
        <div className="hidden md:flex gap-12 justify-center  items-end w-full h-full px-8 pr-14 py-12 ">
          {/* left section */}

          <div className="w-full flex justify-center mt-8 bg-[linear-gradient(to_bottom,_#ffffff_0%,_#FFD9BB_100%)] rounded-[30px] md:max-w-[442px]">
            <Image
              alt=""
              src={businesswoman}
              className="object-cover object-center w-full -mb-2"
              width={270}
              height={304}
            />
          </div>

          {/* right section */}
          <div className="w-min space-y-12">
            <h2
              className="sm:text-lg lg:text-[32px] font-bold"
              dangerouslySetInnerHTML={{ __html: heading || "" }}
            />
            <div className="flex gap-8 mt-8 ">
              {featuresDataWeb.map(({ Icon, id, title }) => (
                <Card
                  key={id}
                  className="p-0 shadow-md  bg-cover bg-no-repeat bg-center border border-[#F2F2F2] w-full xl:min-w-54"
                  style={{
                    backgroundImage: `url(${bgScreen.src})`,
                  }}
                >
                  <CardContent className="p-4 flex gap-2 flex-col text-center items-center justify-center  w-full bg-[#F8F8F8]/80">
                    <Icon className="h-18 w-18 lg:h-27 lg:w-27 " />
                    <h2 className="text-base lg:text-xl font-semibold text-[#5F5F5F]">
                      {title}
                    </h2>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Link href={config.SIGNUP_URI} target="_blank">
              <Button className="px-16 py-5 pt-7 text-lg font-bold text-white rounded-lg cursor-pointer">
                <span className="flex gap-3.5">
                  Register Now
                  <MoveRight className="size-6" />
                </span>
              </Button>
            </Link>
          </div>
        </div>
      )}
    </Fragment>
  );
};

export default MatchmakersUs;
