import React from "react";
import { Skeleton } from "../ui/skeleton";

const CountryPageSkeleton = () => {
  return (
    <section className="bg-[#FAFCFD] relative max-md:pb-8 py-4 md:py-2 xl:py-9 max-md:px-[var(--padding-mb)] md:px-12 xl:px-16 w-full h-full flex flex-col justify-around gap-4 2xl:gap-8 items-center lg:h-[calc(100dvh-80px-48px)] ">
      <div className="flex flex-col-reverse md:flex-row items-center gap-6 w-full ">
        {/* right section */}
        <div className="w-full flex flex-col gap-4 md:gap-8 max-md:text-center max-md:px-8 ">
          <Skeleton className="h-8 w-4/5" />
          <Skeleton className="h-8 w-full max-w-4/5" />
        </div>
        {/* left section */}
        <div className="relative w-full h-full grid grid-cols-3 lg:grid-cols-4 gap-2 xl:gap-3 2xl:gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((v, index) => (
            <div
              key={v}
              className={`w-full h-full aspect-square ${
                index >= 6 ? "hidden lg:block" : ""
              }`}
            >
              <Skeleton className="h-full w-full" />
            </div>
          ))}
        </div>
      </div>
      <Skeleton className="h-full w-full max-w-6xl" />
    </section>
  );
};

export default CountryPageSkeleton;
