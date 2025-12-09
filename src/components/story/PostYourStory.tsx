"use client";
import React, { Fragment, useState } from "react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import AddSuccessStoryForm from "./AddSuccessStoryForm";

const PostYourStory = ({ className }: { className?: string }) => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <Fragment>
      <div
        className={cn("px-[var(--padding-mb)] md:px-20 w-full py-4", className)}
      >
        <div className="w-full flex flex-col md:flex-row gap-4 justify-between items-center bg-[radial-gradient(circle,_#47A8A3_0%,_#478885_100%)] rounded-[20px] px-6 py-6 md:px-8 md:py-10">
          <h2 className="text-xl md:text-[2rem] font-semibold text-white max-md:text-center">
            Got a success story with prime rishta?
            <br className="hidden md:block" /> Share yours with us today!
          </h2>
          <Button
            onClick={() => setOpen(true)}
            className="w-full h-14 max-w-57.5 bg-white p-4 pt-5 text-base font-bold text-[#374A5D] hover:bg-white cursor-pointer"
          >
            Post your story Now
          </Button>
        </div>
      </div>
      <AddSuccessStoryForm setOpen={setOpen} open={open} />
    </Fragment>
  );
};

export default PostYourStory;
