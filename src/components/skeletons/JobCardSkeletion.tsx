import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const JobCardkeleton = () => {
  return (
    <div className="px-6 py-4.5 space-y-5 shadow-md w-full md:w-[200px] rounded-md">
      <Skeleton className="h-4" />
      <Skeleton className="h-3" />
      <Skeleton className="h-9" />
    </div>
  );
};

export default JobCardkeleton;
