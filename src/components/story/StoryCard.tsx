import React, { Fragment, useState } from "react";
import { Card, CardContent } from "../ui/card";
import Image from "next/image";
import { ChevronsRight } from "lucide-react";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import useMedia from "use-media";
import SingleStoryPageMobile from "./SingleStoryPageMobile";
import { TStory } from "@/hooks/useStories";
import { format } from "date-fns";

export interface SuccessStoryType {
  id: string | number;
  name: string;
  date: string;
  image: string;
  content: string;
  county: string;
  href?: string;
}

const StoryCard = ({
  _id,
  brideName,
  groomName,
  description,
  photo,
  createdAt,
}: TStory) => {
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
    <Fragment>
      <Card className="max-w-[540px] p-0">
        <CardContent className="flex flex-col md:flex-row gap-2 md:gap-4 p-3 md:p-5">
          {/* left section */}
          <div className="flex-1 flex flex-col gap-2 md:gap-4">
            <div className="relative aspect-[135/76] md:aspect-square h-full w-full md:max-w-[236px] max-h-[171px] overflow-hidden rounded-sm md:rounded-2xl">
              <Image
                src={photo}
                alt=""
                fill
                className="object-cover object-[center_15%]"
              />
            </div>
            <div className="max-md:text-center">
              <h3 className="text-sm md:text-2xl font-semibold text-[#383838] line-clamp-1">
                {brideName} & {groomName}
              </h3>
              <p className="max-sm:text-[10px] text-[#9D9D9D]">
                Posted on {format(createdAt, "dd MMM yyyy")}
              </p>
            </div>
          </div>
          {/* right section */}
          <div className="flex-1 flex flex-col max-md:gap-2 justify-between">
            <p className="text-[11px] md:text-lg md:font-medium text-[#525252] line-clamp-3 md:line-clamp-6 max-md:text-center">
              {description}
            </p>
            <div className="read-more max-md:justify-center flex gap-2 items-center cursor-pointer order-3">
              <Button
                variant="link"
                onClick={() => handleNavigation(`/stories/${_id}`)}
                className="rounded-lg text-center text-[12px] font-semibold lg:text-xl underline lg:font-medium text-[#3575CF] p-0 cursor-pointer"
              >
                Read More
              </Button>
              <ChevronsRight
                size={12}
                className="block text-[#3575CF] h-3 w-3 md:w-5 md:h-5"
              />
            </div>
          </div>
        </CardContent>
      </Card>
      <SingleStoryPageMobile open={open} setOpen={setOpen} _id={_id} />
    </Fragment>
  );
};

export default StoryCard;
