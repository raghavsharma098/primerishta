"use client";
import React, { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { ChevronRight, ChevronsRight } from "lucide-react";
import useMedia from "use-media";
import { cn } from "@/lib/utils";
import Link from "next/link";

export interface FaqType {
  _id: string | number;
  question: string;
  answer: string | ReactNode;
  order?: number;
}

interface FaqProps {
  className?: string;
  faqs: Array<FaqType>;
  showMoreOption?: boolean;
  showTitle?: boolean;
}

const FAQs = ({
  className,
  faqs,
  showMoreOption = true,
  showTitle = true,
}: FaqProps) => {
  const isMobile = useMedia({ maxWidth: 767 });

  return (
    <div
      className={cn(
        "flex flex-col gap-6 py-9 px-[var(--padding-mb)] md:px-20",
        className
      )}
    >
      {showTitle && (
        <h2 className="text-2xl md:text-[32px] font-semibold text-primary-foreground text-center">
          {isMobile ? "FAQs" : "Frequently Asked Questions"}
        </h2>
      )}
      {/* FAQs list */}
      <div className="w-full">
        <Accordion
          type="single"
          collapsible
          className="w-full flex flex-col gap-4"
          defaultValue="item-1"
        >
          {faqs.map(({ answer, question, _id }) => (
            <AccordionItem
              key={_id}
              value={`${_id}`}
              className="border last:border-b border-[#E1E0E0] px-3.5 py-4 md:px-7 rounded-lg"
            >
              <AccordionTrigger className="p-0 pt-1 items-center text-xs md:text-[22px] font-medium text-[#434343] [&>svg]:size-5 cursor-pointer">
                {question}
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 mt-4">
                <p
                  key={_id}
                  className="text-xs max-md:font-light md:text-base whitespace-pre-line"
                  dangerouslySetInnerHTML={{ __html: answer || "" }}
                />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      {showMoreOption &&
        (isMobile ? (
          <Link
            href="/faq"
            className="read-more flex gap-1 items-center cursor-pointer"
          >
            <h2 className="text-sm font-medium underline pt-1  text-[#3575CF]">
              View More FAQs
            </h2>
            <ChevronsRight size={18} className=" text-[#3575CF]" />
          </Link>
        ) : (
          <p className="flex text-lg md:text-[22px] font-medium text-[#7D7D7D] md:mt-3.5">
            Looking for something else? Refer our{" "}
            <Link
              href="/faq"
              className="flex underline text-primary pl-2 cursor-pointer"
            >
              Detailed FAQ <ChevronRight />
            </Link>{" "}
            Page
          </p>
        ))}
    </div>
  );
};

export default FAQs;
