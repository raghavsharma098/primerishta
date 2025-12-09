"use client";
import Link from "next/link";
import React from "react";
import { Separator } from "./ui/separator";
import { useCountries } from "@/hooks/useCountries";
import { useReligions } from "@/hooks/useReligions";
import { Skeleton } from "./ui/skeleton";
import { generatePageUrl } from "@/lib/utils";
import { usePathname } from "next/navigation";

const TopNav = () => {
  const { data: countries, isLoading: countryLoading } = useCountries();
  const { data: religions, isLoading: religionLoading } = useReligions();
  const pathname = usePathname();
  const isBlogPage = pathname.startsWith("/blog");

  if (isBlogPage) {
    return;
  }

  return (
    <div className="hidden md:flex flex-col md:flex-row justify-center items-center bg-white text-xs md:text-base w-full h-12 p-4 !font-tiro-gurmukhi z-50">
      <nav className="w-full flex justify-evenly">
        {religionLoading && (
          <div className="flex gap-6 w-full justify-center ">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton
                key={`country-skeleton-${i}`}
                className="h-5 w-full sm:w-24"
              />
            ))}
          </div>
        )}
        {religions?.slice(0, 7)?.map(({ slug, name }) => (
          <Link
            key={name}
            href={generatePageUrl({ type: "religion", religion: slug })}
            className="transition-colors hover:text-primary text-sm"
          >
            {name}
          </Link>
        ))}
      </nav>
      <Separator orientation="vertical" className="hidden md:block" />
      <nav className="w-full flex justify-evenly">
        {countryLoading && (
          <div className="flex gap-6 w-full justify-center ">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton
                key={`country-skeleton-${i}`}
                className="h-5 w-full sm:w-24"
              />
            ))}
          </div>
        )}

        {countries?.slice(0, 7)?.map(({ slug, name }) => (
          <Link
            key={name}
            href={generatePageUrl({ type: "country", country: slug })}
            className="transition-colors hover:text-primary text-sm"
          >
            {name}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default TopNav;
