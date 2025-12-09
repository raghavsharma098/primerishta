import React from "react";
import { Skeleton } from "../ui/skeleton";

const SubscriptionPlanSkeleton = () => {
  return (
    <div className="grid md:grid-cols-3 gap-16 md:gap-4 mt-32">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="relative  bg-white max-w-[400px] rounded-2xl"
        >
          {/* card content */}
          <div className="p-8 flex flex-col gap-6 ">
            <Skeleton className="h-8 w-full " />
            <Skeleton className="h-4 w-full" />

            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-12 w-full" />
            <div className="flex flex-col gap-5">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="flex gap-4 items-center">
                  <Skeleton className="h-4 w-4 shrink-0" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SubscriptionPlanSkeleton;
