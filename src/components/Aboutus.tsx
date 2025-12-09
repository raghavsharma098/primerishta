import React from "react";
import { Button } from "./ui/button";
import { MoveRight } from "lucide-react";

interface AboutProps {
  title?: string;
  contents: string;
  showButton?: boolean;
  buttonText?: string;
}

const Aboutus = ({
  contents,
  title = "About Prime Rishta",
  buttonText = "Read More",
  showButton = true,
}: AboutProps) => {
  return (
    <div className="flex flex-col max-md:items-center gap-6 py-12 px-[var(--padding-mb)] md:px-21 md:mt-4">
      <h2 className="text-lg md:text-2xl font-semibold font-anek-gurmukhi">
        {title}
      </h2>
      <p className="text-sm md:text-xl font-medium text-[#515151] whitespace-pre-line">
        {contents}
      </p>

      {showButton && (
        <Button className="px-16 py-4 pt-6 w-full md:max-w-[263px] text-[0.9375rem] md:text-lg font-bold text-white rounded-[8px] md:rounded-lg bg-[radial-gradient(circle,_#53A0C4_0%,_#4993B5_100%)] cursor-pointer">
          <span className="flex gap-3.5">
            {buttonText}
            <MoveRight className="size-5" />
          </span>
        </Button>
      )}
    </div>
  );
};
export default Aboutus;
