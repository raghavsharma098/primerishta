"use client";
import PopularStories from "@/components/story/PopularStories";
import PostYourStory from "@/components/story/PostYourStory";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { MoveLeft, MoveRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { Fragment, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useStories } from "@/hooks/useStories";
import { format } from "date-fns";
import ExploreStory from "@/components/story/ExploreStory";

const SingleStory = () => {
  const [selected, setSelected] = useState(0);
  const router = useRouter();
  const params = useParams();
  const storyId = params?.id as string;
  const { data: stories = [], isLoading } = useStories();

  useEffect(() => {
    const index = stories.findIndex((item) => {
      return item._id === storyId;
    });
    if (index !== -1) {
      setSelected(index);
    }
  }, [storyId, stories]);

  return (
    <Fragment>
      <section className="pb-8">
        <div className="bg-[#FAFCFD] px-20 py-11 flex flex-col gap-8 items-center ">
          <div className="w-full flex justify-between items-end">
            <div className="flex gap-2 items-center">
              <MoveLeft
                className="size-10 -mt-2 cursor-pointer"
                onClick={() => router.back()}
              />

              <span className="text-[2rem] font-bold pt-1">
                Success Stories
              </span>
            </div>

            <Button
              className="px-11 py-6 md:py-6 w-full md:max-w-[260px] max-md:text-base font-bold text-white rounded-lg cursor-pointer"
              asChild
            >
              <Link href="/stories">
                <span className="pt-1">View All Stories</span>
                <MoveRight className="size-6" />
              </Link>
            </Button>
          </div>
          {isLoading && <div>Loading...</div>}
          {/*  */}
          {!isLoading && (
            <>
              <Card className="p-4 pb-6 md:p-6 md:pb-12 h-full w-full rounded-3xl mt-4">
                <CardContent className="flex flex-col gap-6 justify-between p-0 h-full w-full">
                  <div className="flex justify-between">
                    <div className="">
                      <h1 className="text-lg lg:text-[1.75rem] font-semibold text-[#383838]">
                        Story of {stories[selected]?.brideName} &{" "}
                        {stories[selected]?.groomName}
                      </h1>
                      <h2 className="text-xl font-medium text-[#3575CF]">
                        Married on{" "}
                        {format(stories[selected]?.marriageDate, "dd MMM yyyy")}
                      </h2>
                    </div>
                    <p className="text-xl text-[#A9A9A9]  pt-1">
                      Posted on{" "}
                      {format(stories[selected]?.createdAt, "dd MMM yyyy")}
                    </p>
                  </div>
                  <div className="flex flex-col md:flex-row gap-2.5 md:gap-8 items-center w-full">
                    {/* profile image */}
                    <div className="relative w-full aspect-[450/360] max-w-[450px] overflow-hidden rounded-xl">
                      <Image
                        src={stories[selected]?.photo}
                        alt=""
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="w-full py-4">
                      {/* double quotes symbol */}
                      <p className="text-[#525252] lg:text-xl font-medium">
                        {stories[selected]?.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Carousel
                opts={{
                  align: "start",
                }}
                className="max-w-md"
              >
                <CarouselContent>
                  {stories.map(({ photo, _id }, index) => (
                    <CarouselItem
                      key={_id}
                      className={`${
                        stories.length >= 6
                          ? "basis-1/4 md:basis-1/6"
                          : "basis-auto"
                      }  flex-shrink-0`}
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
            </>
          )}
        </div>
        <PostYourStory className="py-9" />

        {/* explore success story */}
        <ExploreStory />
        {/* popular story */}
        <PopularStories />
      </section>
    </Fragment>
  );
};

export default SingleStory;
