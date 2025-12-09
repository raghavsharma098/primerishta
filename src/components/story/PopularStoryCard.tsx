import React, { Fragment, useState } from "react";
import { Card } from "../ui/card";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
import useMedia from "use-media";
import SingleStoryPageMobile from "./SingleStoryPageMobile";
import { TStory } from "@/hooks/useStories";

const PopularStoryCard = ({
  groomName,
  brideName,
  photo,
  country,
  description,
  _id,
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
      <Card className="p-4 w-full gap-3 md:max-w-54">
        <div className="relative w-full aspect-[253/134] md:aspect-[192/94] rounded-md md:rounded-lg overflow-hidden">
          <Image
            src={photo}
            alt=""
            fill
            className="object-cover object-[center_20%]"
            sizes="100vw"
          />
        </div>
        {/* name-country section */}
        <div className="flex justify-between ">
          <div>
            <h3 className="font-semibold text-sm text-[#383838] line-clamp-1">
              {brideName} & {groomName}
            </h3>
            <p className="text-[#9D9D9D] line-clamp-1">{country.name}</p>
          </div>
          <MoveUpRight
            size={16}
            onClick={() => handleNavigation(`/stories/${_id}`)}
            className="h-7 w-7 rounded-full bg-[#6282FE] text-white p-1.5 cursor-pointer"
          />
        </div>
        <p className="text-sm font-light text-[#525252] line-clamp-3">
          {description}
        </p>
      </Card>
      <SingleStoryPageMobile
        open={open}
        setOpen={setOpen}
        _id={_id}
        // data={{ content, date, image, name, href, id, county }}
      />
    </Fragment>
  );
};

export default PopularStoryCard;
