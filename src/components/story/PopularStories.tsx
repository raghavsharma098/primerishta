import React from "react";
import { Card, CardContent } from "../ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import PopularStoryCard from "./PopularStoryCard";
import { cn } from "@/lib/utils";
import { useStories } from "@/hooks/useStories";

const PopularStories = ({ className }: { className?: string }) => {
  const { data = [] } = useStories();

  return (
    <div
      className={cn("w-full px-[var(--padding-mb)] md:px-20 py-8", className)}
    >
      <Card className="w-full p-0 bg-[#F4FAFF]">
        <CardContent className="p-4 md:px-14 md:py-6">
          <div className="flex flex-col gap-4 md:gap-6 items-center">
            <p className="text-base font-medium  text-primary-foreground">
              Popular Stories
            </p>
            <Carousel className="w-full flex flex-col gap-4">
              <CarouselContent className="pb-4 md:mx-auto ">
                {data.map((pstory) => (
                  <CarouselItem
                    key={pstory._id}
                    className="md:basis-1/4 lg:basis-1/5"
                  >
                    <PopularStoryCard {...pstory} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center items-center gap-4 mt-2 md:mt-4 w-full">
                <CarouselPrevious className="relative" />
                <CarouselNext className="relative" />
              </div>
            </Carousel>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PopularStories;
