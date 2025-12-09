"use client";
import { Button } from "@/components/ui/button";
import { ChevronsRight, MoveRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import AutoScroll from "embla-carousel-auto-scroll";
import { Fragment, useRef, useState } from "react";
import Image from "next/image";

import image1 from "@/images/story-image1.jpg";
import image2 from "@/images/story-image2.jpg";
import image3 from "@/images/story-image3.jpg";
import image4 from "@/images/story-image4.jpg";
import image5 from "@/images/story-image5.jpg";
import image6 from "@/images/ceremony.jpg";
import image7 from "@/images/happy-married-couple.jpg";
import image8 from "@/images/wedding-couple.jpg";
import image9 from "@/images/married-couple.jpg";
import StoryCard from "@/components/story/StoryCard";

import PostYourStory from "@/components/story/PostYourStory";
import PopularStories from "@/components/story/PopularStories";
import { useStories } from "@/hooks/useStories";
import ExploreStory from "@/components/story/ExploreStory";

const SuccessStory = () => {
  const plugin = useRef(
    AutoScroll({ playOnInit: true, stopOnInteraction: false, speed: 1.5 })
  );
  const [maxStory, setMaxStory] = useState<number>(6);

  const storyImages = [
    image1,
    image2,
    image3,
    image4,
    image5,
    image6,
    image7,
    image8,
    image9,
  ];

  const { data: recentStories = [] } = useStories();

  return (
    <section className="flex flex-col items-center gap-6 py-9 md:py-11">
      <h1 className="text-[1.375rem] lg:text-[2.5rem] font-bold text-[#292828] px-[var(--padding-mb)]">
        Real Connections. True Stories.
      </h1>
      <p className="text-base md:text-lg italic text-[#696969] md:max-w-[800px] text-center px-[var(--padding-mb)]">
        Each story here began with a simple match and blossomed into something
        meaningful. From heartfelt chats to lasting bonds, Prime Rishta has
        helped couples find love across distances and differences.
      </p>
      <div className="w-full px-[var(--padding-mb)] flex justify-center">
        <Button className="px-11 py-6 md:py-6 w-full md:max-w-[260px] max-md:text-base font-bold text-white rounded-lg cursor-pointer">
          <span className="pt-1">Get Started</span>
          <MoveRight className="size-6" />
        </Button>
      </div>

      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[plugin.current]}
        className="w-full mt-8"
      >
        <CarouselContent className="-ml-1 w-full">
          {[...storyImages, ...storyImages].map((img, index) => (
            <CarouselItem
              key={index}
              className="px-[1px] basis-1/2 md:basis-1/3 lg:basis-1/8 rounded-sm overflow-hidden"
            >
              <div className="relative aspect-[262/204]">
                <Image src={img} alt="" fill className="object-cover" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Recent success story */}
      <div className="flex flex-col items-center mx-auto mt-8 max-md:px-[var(--padding-mb)]">
        <h2 className="w-full text-2xl md:text-[2rem] font-semibold text-primary-foreground max-md:text-center">
          Recent Success Stories
        </h2>
        <div className="grid grid-cols-2 gap-4  md:gap-x-10 md:gap-y-8 mt-4">
          {recentStories
            .filter((_, index) => index < maxStory)
            .map((recent) => (
              <StoryCard key={recent._id} {...recent} />
            ))}
        </div>
        {maxStory < recentStories.length && (
          <Fragment>
            <div className="md:hidden read-more max-md:justify-center flex gap-2 items-center cursor-pointer mt-8">
              <Button
                variant="outline"
                onClick={() => setMaxStory(recentStories.length)}
                className="rounded-lg text-center text-[12px] font-semibold lg:text-xl underline lg:font-medium text-[#3575CF] p-0 h-0 pt-[2px] border-0 bg-transparent hover:bg-transparent "
              >
                Show more Results
              </Button>
              <ChevronsRight
                size={12}
                className="block text-[#3575CF] h-3 w-3 md:w-5 md:h-5"
              />
            </div>

            <Button
              onClick={() => setMaxStory(recentStories.length)}
              className="max-md:hidden px-11 py-5 pt-6 mt-12 md:max-w-[350px] font-bold text-white rounded-lg cursor-pointer"
            >
              View All Success Stories
            </Button>
          </Fragment>
        )}
      </div>

      <PostYourStory className="mt-10 md:mt-20" />

      {/* explore success story */}
      <ExploreStory />

      {/* popular story */}
      <PopularStories className="py-4" />
    </section>
  );
};

export default SuccessStory;
