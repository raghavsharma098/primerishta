import React from "react";
import { Skeleton } from "../ui/skeleton";

const FAQSkeleton = () => {
  return (
    <section className="flex flex-col items-center gap-4 pb-8 max-md:py-8">
      <div className="flex flex-col items-center max-md:gap-8 w-full md:h-[calc(100dvh-80px-48px)]">
        <div className="md:h-[38%] w-full flex flex-col gap-4 items-center justify-center text-center px-[var(--padding-mb)]">
          <Skeleton className="h-8 w-4/5" />
          <Skeleton className="h-8 w-full max-w-4/5" />
        </div>
        <div className="relative w-full aspect-[3/1] md:h-[62%]">
          <Skeleton className="h-full w-full" />
        </div>
      </div>
    </section>
  );
};

export default FAQSkeleton;
