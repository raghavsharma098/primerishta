import React from "react";
import { Card, CardContent } from "../ui/card";
import Combobox from "@/components/Combobox";
import { useCountries } from "@/hooks/useCountries";
import { generatePageUrl } from "@/lib/utils";
import Link from "next/link";

const ExploreStory = () => {
  const { data: countries = [] } = useCountries();
  return (
    <div className="w-full px-[var(--padding-mb)] md:px-20 py-4 mt-8 md:mt-14">
      <h2 className="text-2xl md:text-[2rem] text-primary-foreground text-center">
        Explore Success Stories By <br />
        <span className="text-primary font-semibold">any Country</span>
      </h2>
      <Card className="w-full p-0 bg-[#F4FAFF] mt-6">
        <CardContent className="flex flex-col gap-4 md:gap-6 items-center px-[22px] md:px-8 py-6">
          <p className="text-lg md:text-xl text-[#434343]">Begin Your Search</p>
          <div className="h-12 sm:h-16 w-full">
            <Combobox
              list={countries.map(({ name, slug }) => ({
                label: name,
                value: slug,
              }))}
              placeholder="Search any Country"
              onChange={(v) => {
                console.log(v);
              }}
              className="w-full h-full justify-between bg-white border-0 focus-visible:ring-0 hover:bg-white rounded-md pt-3 !text-[12px] sm:!text-lg"
            />
          </div>
          <nav className="flex justify-center text-left flex-wrap gap-y-4 sm:gap-y-7 text-nowrap divide-x divide-[#E1E1E1]">
            {countries.map(({ name, slug }) => (
              <Link
                key={name}
                href={generatePageUrl({
                  type: "country",
                  country: slug,
                })}
                className="transition-colors hover:text-primary px-4 sm:px-9 text-[#5D5D5D] text-sm md:text-xl leading-6 pt-1"
              >
                {name}
              </Link>
            ))}
          </nav>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExploreStory;
