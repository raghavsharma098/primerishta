import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import leftQuotation from "@/images/left-double-quotation.png";
import Image from "next/image";
import { Separator } from "./ui/separator";
import { ChevronsRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { cn } from "@/lib/utils";
import { SuccessStoryType } from "./story/StoryCard";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import useMedia from "use-media";
import SingleStoryPageMobile from "./story/SingleStoryPageMobile";
import { useStories } from "@/hooks/useStories";
import { format } from "date-fns";

type PerfectMatcheProps = {
  heading?: string;
  className?: string;
  profiles?: Array<SuccessStoryType>;
};

const PerfectlyMatchedSection = ({
  className,
  heading = "Perfectly Matched by Prime Rishta",
}: PerfectMatcheProps) => {
  const [selected, setSelected] = useState(0);
  const { data: profiles = [], isLoading } = useStories();

  const router = useRouter();
  const isMobile = useMedia({ maxWidth: 767 });
  const [open, setOpen] = useState<boolean>(false);

  const handleNavigation = (path: string) => {
    if (isMobile) {
      setOpen(true);
    } else {
      router.push(path);
    }
  };

  return (
    <section
      className={cn(
        "w-full h-auto px-[var(--padding-mb)] md:px-20 py-6 flex flex-col justify-center items-center gap-6",
        className
      )}
    >
      <h2 className="max-md:text-center max-md:px-14 text-2xl leading-8 sm:text-[2rem] font-semibold sm:leading-12 text-primary-foreground ">
        {heading}
      </h2>
      {isLoading && <div>Loading...</div>}
      {profiles.length > 0 && !isLoading && (
        <>
          <Card className="p-3 pb-4 md:p-5 h-full md:h-[min(30vw,347px)] rounded-3xl">
            <CardContent className="flex flex-col md:flex-row gap-2.5 md:gap-7 p-0 h-full w-full">
              <div className="h-full w-full max-md:h-[225px] md:max-w-[335px] md:max-h-[307px]">
                {/* profile image */}
                <Image
                  src={profiles[selected].photo}
                  alt=""
                  width={315}
                  height={225}
                  className="object-cover object-center rounded-3xl h-full w-full"
                />
              </div>

              <div className="relative flex flex-col gap-4 w-full">
                <div className="description order-2">
                  {/* double quotes symbol */}
                  <Image
                    src={leftQuotation}
                    alt=""
                    className="object-left -ml-2 -mt-2 h-8 w-7 md:h-12 md:w-11"
                    width={40}
                    height={31}
                    style={{
                      filter:
                        "brightness(0) saturate(100%) invert(85%) sepia(0%) saturate(2%) hue-rotate(0deg)",
                    }}
                  />
                  <p className="text-[#525252] lg:text-xl md:font-medium md:leading-8 line-clamp-3 lg:line-clamp-5">
                    {profiles[selected].description}
                  </p>
                </div>
                <div className="read-more flex gap-2 items-center cursor-pointer order-3">
                  <Button
                    variant="link"
                    onClick={() =>
                      handleNavigation(`/stories/${profiles[selected]._id}`)
                    }
                    className="max-md:w-full rounded-lg text-center text-[15px] font-semibold lg:text-xl md:underline lg:font-medium text-[#3575CF] max-md:border border-[#3575CF] p-0 cursor-pointer"
                  >
                    Read More
                  </Button>
                  <ChevronsRight
                    size={18}
                    className="hidden md:block text-[#3575CF]"
                  />
                </div>
                <div className="flex items-center max-md:justify-between gap-2 h-8 md:absolute bottom-0 order-1">
                  <h3 className="text-lg lg:text-2xl font-semibold text-[#383838] pt-2">
                    {profiles[selected].groomName} &{" "}
                    {profiles[selected].brideName}
                  </h3>
                  <Separator
                    orientation="vertical"
                    className="hidden md:block text-[#9D9D9D]"
                  />
                  <p className="md:text-base text-[#9D9D9D] pt-2">
                    {format(profiles[selected].marriageDate, "dd MMM yyyy")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Carousel
            opts={{
              align: "start",
            }}
            className="max-w-lg"
          >
            <CarouselContent>
              {profiles.map(({ photo, _id }, index) => (
                <CarouselItem
                  key={_id}
                  className={`${
                    profiles.length >= 6
                      ? "basis-1/4 md:basis-1/6"
                      : "basis-auto"
                  }`}
                  onClick={() => setSelected(index)}
                >
                  <div
                    className={`p-1  inset-1 rounded-md md:rounded-xl border-2  h-12 w-12 md:h-16 md:w-16 cursor-pointer ${
                      selected === index
                        ? "border-primary"
                        : "border-transparent"
                    }`}
                  >
                    <Image
                      src={photo}
                      alt=""
                      width={64}
                      height={64}
                      className={`object-cover object-center h-full w-full rounded-md border-[#CDCDCD] ${
                        selected === index ? "border" : ""
                      }`}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="border-primary-foreground cursor-pointer" />
            <CarouselNext className="border-primary-foreground cursor-pointer" />
          </Carousel>
          <SingleStoryPageMobile
            open={open}
            setOpen={setOpen}
            _id={profiles[selected]._id}
          />
        </>
      )}
    </section>
  );
};

export default PerfectlyMatchedSection;
