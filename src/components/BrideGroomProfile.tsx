import React, { Fragment } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselDotNavigation,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import useMedia from "use-media";
import { ChevronsRight } from "lucide-react";
import {
  TBrideGroomProfile,
  useBrideGroomProfiles,
} from "@/hooks/useBrideGroomProfiles";
import Link from "next/link";
import config from "@/lib/config";

type BrideGroomTabType = {
  value: "bride" | "groom";
  label: string;
};
type ProfileFilterParams = {
  country?: string;
  religion?: string;
  language?: string;
  state?: string;
  profession?: string;
  education?: string;
};

type BrideGroomProfileTabContentType = {
  value: BrideGroomTabType["value"];
  label: string;
  profiles: Array<TBrideGroomProfile>;
};

type BrideGroomParams = {
  defaultTab?: BrideGroomTabType["value"];
  showCaste?: boolean;
  filter?: ProfileFilterParams;
};

const BrideGroomProfile = ({
  defaultTab = "bride",
  showCaste = false,
  filter = {},
}: BrideGroomParams) => {
  const isMobile = useMedia({ maxWidth: 767 });
  const { data: profileData = [] } = useBrideGroomProfiles({ filter });

  let tabsList: BrideGroomTabType[] = [];

  const tabContent: BrideGroomProfileTabContentType[] = [
    {
      profiles: profileData.filter(({ type }) => type === "bride"),
      value: "bride",
      label: "Bride",
    },
    {
      profiles: profileData.filter(({ type }) => type === "groom"),
      value: "groom",
      label: "Groom",
    },
  ];

  if (Array.isArray(tabContent) && tabContent.length) {
    tabsList = tabContent.map(({ label, value }) => ({
      value,
      label,
    }));
  }

  return (
    <div className="px-[var(--padding-mb,20px)] md:px-20 max-md:pt-4 max-md:pb-8 md:py-6 flex flex-col items-center">
      <Tabs
        defaultValue={defaultTab?.toString()}
        className="w-full items-center"
      >
        <TabsList className="bg-transparent flex w-max flex-wrap gap-4 h-full">
          {tabsList.map(({ value, label }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="text-2xl sm:text-[28px] w-min h-full font-semibold border-4 text-[#3D5871] bg-transparent cursor-pointer data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=inactive]:[&_.bottom-line]:bg-transparent"
            >
              <div className="flex flex-col w-max">
                <h2 className="px-6">{label}</h2>
                <div className="bottom-line h-1.5 w-full bg-[#3D5871] rounded-full "></div>
              </div>
            </TabsTrigger>
          ))}
        </TabsList>

        {isMobile ? (
          <Fragment>
            {tabContent.map(({ profiles, value }) => (
              <TabsContent
                key={value}
                value={value}
                className="flex flex-col items-center gap-4 w-full"
              >
                {/* //! Pick random 4 profile for mobile  */}
                {profiles
                  .sort(() => Math.random() - 0.5)
                  .slice(0, 4)
                  .map((profile) => (
                    <Card
                      key={profile._id}
                      className="w-full flex flex-col items-center py-8 sm:py-9 sm:px-4 mt-2 md:border-[#D5D5D587]/53"
                    >
                      <RenderProfileCard
                        key={profile._id}
                        {...profile}
                        showCaste={showCaste}
                      />
                    </Card>
                  ))}
              </TabsContent>
            ))}
            {/* // ! when click on it, redict to login */}
            <h2 className="flex gap-1 text-[15px] font-semibold text-primary mt-8">
              Show more Results <ChevronsRight className="size-5" />
            </h2>
          </Fragment>
        ) : (
          <div className="w-full flex flex-col items-center py-4">
            {tabContent.map(({ value, profiles }) => (
              <TabsContent
                key={value}
                value={value}
                className="flex flex-col items-center gap-8 w-full "
              >
                <Carousel
                  opts={{
                    align: "center",
                  }}
                  className="w-full flex flex-col"
                >
                  <CarouselContent className="px-4">
                    {profiles.map((profile) => (
                      <CarouselItem
                        key={profile._id}
                        className="basis-1/1 sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                      >
                        <RenderProfileCard
                          key={profile._id}
                          {...profile}
                          showCaste={showCaste}
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  {profiles.length > 0 && (
                    <div className="flex justify-evenly md:justify-center items-center gap-4 md:gap-12 mt-12 w-full">
                      <CarouselPrevious className="relative translate-0 left-0 text-[#3D5871] border-[#3D5871] hover:text-[#3D5871] cursor-pointer" />
                      <CarouselDotNavigation className="size-2 [&.selected]:w-10 [&.selected]:bg-primary border-primary" />
                      <CarouselNext className="relative translate-0 right-0 text-[#3D5871] border-[#3D5871] hover:text-[#3D5871] cursor-pointer" />
                    </div>
                  )}
                </Carousel>
              </TabsContent>
            ))}
          </div>
        )}
      </Tabs>
    </div>
  );
};

const RenderProfileCard = ({
  age,
  image,
  location,
  name,
  profession,
  religion,
  showCaste,
  caste,
}: TBrideGroomProfile & { showCaste: boolean }) => {
  return (
    <section className="flex flex-col items-center gap-1">
      <div className="aspect-[268/278] w-full max-w-max overflow-hidden rounded-[20px] ">
        <Image
          src={image}
          alt=""
          height={278}
          width={268}
          className="object-cover object-top"
        />
      </div>
      <h2 className="text-[25.19px] md:text-2xl font-medium text-[#444647] mt-4">
        {name}
      </h2>
      <p className="text-lg md:text-base text-[#5D5D5D]">
        {showCaste && caste ? caste : religion.name}
      </p>
      <div className="text-[15px] sm:text-sm xl:text-base text-[#5D5D5D] flex gap-2 w-max divide-x-2 divide-[#CBCBCB]">
        <span className="pr-2">{age} years</span>
        <span className="pr-2 max-w-[120px] truncate text-center">
          {profession.detail || profession.type.name}
        </span>
        <span>{location}</span>
      </div>
      <Button
        className="bg-primary text-white rounded-[10px] text-xl md:text-base font-semibold py-3 pt-4 w-full h-full max-h-[56px] max-w-[198px] md:max-h-[44px] md:max-w-[137px] mt-6 cursor-pointer"
        asChild
      >
        <Link href={config.SIGNUP_URI} target="_blank">
          Connect
        </Link>
      </Button>
    </section>
  );
};

export default BrideGroomProfile;
