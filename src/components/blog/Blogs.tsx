import React from "react";
import Image from "next/image";
import { Separator } from "../ui/separator";
import { ChevronsRight } from "lucide-react";
import { Button } from "../ui/button";
import useMedia from "use-media";
import { cn } from "@/lib/utils";
import Link from "next/link";

export interface BlogCard {
  id: string | number;
  title: string;
  author: string;
  date: string;
  description: string;
  image: string;
  category: {
    name: string;
    bgColor: string;
  };
}

interface BlogProps {
  title?: string;
  blogs: BlogCard[];
  variant?: "full" | "compact";
  showButton?: boolean;
  buttonText?: string;
  className?: string;
}

const Blogs = ({
  blogs,
  title = "",
  variant = "compact",
  buttonText = "View All",
  showButton = true,
  className,
}: BlogProps) => {
  const isMobile = useMedia({ maxWidth: 767 });

  return "";

  const CardComponent = variant === "compact" ? BlogCardCompact : BlogCardFull;

  return (
    <div
      className={cn(
        "px-[var(--padding-mb)] md:px-20 py-8 flex flex-col items-center",
        className
      )}
    >
      {title && (
        <h3 className="text-2xl md:text-[32px] font-semibold text-primary-foreground">
          {title}
        </h3>
      )}
      {!isMobile ? (
        <CardComponent blogs={blogs} />
      ) : (
        <div className="md:hidden flex flex-col gap-5 mt-6">
          {blogs
            .filter((b, indx) => indx <= 2)
            .map(
              ({ category, date, description, id, image, author, title }) => (
                <div
                  key={id}
                  className="flex gap-2.5 bg-white border border-[#FFDCAE] h-full w-full p-2 rounded-2xl"
                >
                  <div className="relative w-full h-auto max-w-[137px] max-h-[120px]">
                    <div
                      className="absolute content-center top-0 text-center text-xs font-normal text-white pt-[5px] w-full h-full max-h-[30px] rounded-ss-md rounded-se-md"
                      style={{ backgroundColor: category.bgColor }}
                    >
                      {category.name}
                    </div>
                    <Image
                      src={image}
                      alt=""
                      width={137}
                      height={120}
                      className="object-cover object-center h-full w-full rounded-md"
                    />
                  </div>
                  <div className="w-full flex flex-col gap-1.5 mt-1">
                    <h3 className="text-[13px] leading-4 font-semibold text-primary-foreground">
                      {title}
                    </h3>
                    <div className="flex gap-2 text-[8px] text-[#727171]">
                      {author}
                      <Separator orientation="vertical" />
                      {date}
                    </div>

                    <p className="text-[#434343] line-clamp-2 text-[11px] leading-3.5">
                      {description}{" "}
                    </p>
                    <h2 className="text-[11px] font-medium underline pt-1  text-[#3575CF] cursor-pointer">
                      Read More
                    </h2>
                  </div>
                </div>
              )
            )}
        </div>
      )}
      {showButton && (
        <Button
          asChild
          className="mt-6 w-full md:max-w-[265px] md:mt-12 py-4 pt-6 px-11 text-lg font-bold text-center text-white bg-[radial-gradient(circle,_#FD8565_0%,_#F86842_100%)] cursor-pointer"
        >
          <Link href="/blog">{buttonText}</Link>
        </Button>
      )}
    </div>
  );
};

export default Blogs;

const BlogCardFull = ({ blogs }: { blogs: BlogCard[] }) => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
      {blogs.map(
        ({ author, category, date, description, id, image, title }) => (
          <div
            key={id}
            className="flex flex-col gap-4 bg-white p-3 rounded-xl border border-[#FFD0BE]"
          >
            <div className="relative w-full h-54 rounded-md">
              <div
                className={`absolute content-center z-10 top-0 left-0 text-center text-xs font-normal text-white pt-[5px] w-full h-full max-w-[129px] max-h-[30px] rounded-ss-[12px] rounded-ee-[12px]`}
                style={{ backgroundColor: category.bgColor }}
              >
                {category.name}
              </div>
              <Image
                src={image}
                alt={title}
                layout="fill"
                objectFit="cover"
                className="object-cover object-center h-full w-full rounded-[12px]"
              />
            </div>
            <h3 className="text-xl font-medium text-[#110E1E]">{title}</h3>
            <p className="text-sm text-[#707070] line-clamp-3 leading-6">
              {description}
            </p>
            <Separator />
            <div className="text-[13px] text-[#6692D0] font-medium flex justify-center divide-x divide-[#C4C4C4] ">
              <span className="pt-1 pr-2.5">{author}</span>
              <span className="pt-1 pl-2.5">{date}</span>
            </div>
          </div>
        )
      )}
    </div>
  );
};

const BlogCardCompact = ({ blogs }: { blogs: BlogCard[] }) => {
  return (
    <div className="hidden md:grid md:grid-cols-4 gap-5 mt-8">
      {blogs.map(
        ({ category, date, description, id, image, author, title }, index) => (
          <div
            key={id}
            className={`flex flex-col gap-2.5  bg-white border border-[#FF4000]/60 h-full w-auto p-3 rounded-[1.25rem] ${
              index === 0 ? "md:col-span-2 md:row-span-2" : ""
            }`}
          >
            <div
              className={`relative w-full h-full max-h-[12vw] ${
                index === 0 ? "max-h-[370px]" : "max-md:max-h-[120px]"
              }`}
            >
              <div
                className={`absolute content-center top-0 left-0 text-center text-xs font-normal text-white pt-[5px] w-full h-full max-w-[129px] max-h-[30px] rounded-ss-2xl rounded-ee-2xl`}
                style={{ backgroundColor: category.bgColor }}
              >
                {category.name}
              </div>
              <Image
                src={image}
                alt=""
                width={250}
                height={138}
                className="object-cover object-center h-full w-full rounded-2xl"
              />
            </div>
            <div className="w-full h-auto flex flex-col">
              <h3
                className={`${
                  index === 0 ? "text-2xl" : "text-lg"
                } font-medium text-primary-foreground mt-2.5 line-clamp-2 leading-tight`}
              >
                {title}
              </h3>

              {index === 0 && (
                <p className="text-[#434343] line-clamp-3 mt-2">
                  {description}{" "}
                </p>
              )}
              <div
                className={`read-more flex gap-1 items-center cursor-pointer ${
                  index === 0 ? "mt-3" : ""
                }`}
              >
                <h2 className="text-lg font-medium underline pt-1  text-[#3575CF]">
                  Read More
                </h2>
                <ChevronsRight
                  size={20}
                  className="hidden md:block text-[#3575CF]"
                />
              </div>
              {author && index === 0 && (
                <div className="flex gap-4 text-[#888888] mt-4">
                  {author} <Separator orientation="vertical" />
                  {date}
                </div>
              )}
            </div>
          </div>
        )
      )}
    </div>
  );
};
