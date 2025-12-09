"use client";
import React, { Fragment, useEffect, useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import leftQuotation from "@/images/left-double-quotation.png";
import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import { TStory, useStories } from "@/hooks/useStories";
const SingleStoryPageMobile = ({
  open,
  setOpen,
  // data,
  _id,
}: {
  open: boolean;
  _id: string;
  setOpen: (e: boolean) => void;
  // data: SuccessStoryType;
}) => {
  const [selected, setSelected] = useState(-1);
  const [currentStory, setCurrentStory] = useState<TStory | null>(null);

  const { data = [] } = useStories();

  useEffect(() => {
    setCurrentStory(data.find((item) => item._id === _id) || null);

    return () => {
      setCurrentStory(null);
      setSelected(-10);
    };
  }, [_id, data]);

  const handleSelect = (index: number) => {
    setSelected(index);
    setCurrentStory(data[index]);
  };

  return (
    <Fragment>
      {currentStory && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="w-full px-4 pt-0 pb-2 [&>button]:p-2 [&>button]:rounded-full [&>button]:mt-2 [&>button]:mr-2 [&>button]:bg-white [&>button]:border ">
            <div className="w-full flex flex-col  gap-4 mt-4 max-h-[calc(100dvh-3rem)] overflow-hidden overflow-y-auto">
              <div className="relative w-full  aspect-[309/283] overflow-hidden rounded-xl flex-shrink-0">
                <Image
                  src={currentStory?.photo as string}
                  alt=""
                  fill
                  className="object-cover object-[center_15%] "
                />
              </div>
              <Image
                src={leftQuotation}
                alt=""
                className="object-left size-12 -ml-2"
                width={40}
                height={31}
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(85%) sepia(0%) saturate(2%) hue-rotate(0deg)",
                }}
              />
              <h1 className="text-lg font-semibold text-[#383838]">
                {currentStory?.brideName} & {currentStory?.groomName}
              </h1>
              <h2 className="text-sm font-medium text-[#3575CF]">
                Married on {currentStory?.marriageDate}
              </h2>
              <p className="text-[#525252] text-base">
                {currentStory?.description}
              </p>
              <p className="text-sm text-[#A9A9A9]">Posted on 12/05/2025</p>
              <Separator />
              <h2 className="font-semibold">Browse More</h2>
              <Carousel className="w-full">
                <CarouselContent>
                  {data.map(({ _id, photo }, index) => (
                    <CarouselItem
                      key={_id}
                      className="basis-1/4"
                      onClick={() => handleSelect(index)}
                    >
                      <div
                        className={`p-1.5 rounded-xl border-2  h-20 w-20 ${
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
                          className={`object-cover object-center h-full w-full rounded-xl border-[#CDCDCD] ${
                            selected === index ? "border" : ""
                          }`}
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </Fragment>
  );
};

export default SingleStoryPageMobile;
