import React, { ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "./ui/card";
import Link from "next/link";
import { navItem } from "@/lib/types";
import Combobox from "./Combobox";
import { cn } from "@/lib/utils";

export type TabType = {
  id: string | number;
  label: string;
};

export type TabContentType = {
  tabName:
    | "country"
    | "state"
    | "religion"
    | "language"
    | "profession"
    | "education";
  tabLabel: string;
  title: string;
  showSearchBox: boolean;
  searchPlaceholder?: string;
  popularOptions: Array<navItem>;
  searchOptions: Array<{ label: string; value: string }>;
  onSelect?: (v: string) => void;
};

export type ExploreProfilePropType = {
  heading: ReactNode;
  headingClassName?: string;
  defaultTab?: TabContentType["tabName"];
  showOthers?: boolean;
  otherTitle?: string;
  otherOptions?: Array<navItem>;
  tabsContent: Array<TabContentType>;
};

const ExploreProfileBy = ({
  heading = "Explore Matrimonial Profile By",
  defaultTab,
  tabsContent = [],
  headingClassName = "",
  otherTitle = "Other",
  showOthers = false,
  otherOptions = [],
}: ExploreProfilePropType) => {
  let tabsList: TabType[] = [];

  if (Array.isArray(tabsContent) && tabsContent.length) {
    tabsList = tabsContent.map(({ tabName, tabLabel }) => ({
      id: tabName,
      label: tabLabel,
    }));
  }

  return (
    <div
      className="px-[var(--padding-mb,20px)] md:px-20 pt-11 pb-6 flex flex-col items-center bg-linear-to-bl from-[#FBFDFF] to-[#F8F9F9]"
      id="explore-profile"
    >
      <h2
        className={cn(
          "text-xl md:text-[32px] font-normal md:leading-12 text-primary-foreground max-w-[260px] md:max-w-[430px] text-center",
          headingClassName
        )}
        dangerouslySetInnerHTML={{ __html: heading || "" }}
      />

      <Tabs
        defaultValue={defaultTab?.toString()}
        className="w-full items-center mt-8"
      >
        <TabsList className="bg-transparent flex w-full flex-wrap gap-5 h-full ">
          {tabsList.map(({ id, label }) => (
            <TabsTrigger
              key={id}
              value={id as string}
              className="text-sm sm:text-[22px] w-full h-full md:max-w-40 font-medium text-[#405765] data-[state=active]:text-primary data-[state=active]:border-primary p-0 py-2 pt-3 px-2.5 rounded-sm bg-transparent cursor-pointer max-sm:max-h-[33px] sm:max-h-[62px] "
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        <Card className="w-full flex flex-col items-center py-8 px-2 sm:py-9 sm:px-4 mt-9 shadow-none md:shadow-md md:border-[#D5D5D587]/53">
          {tabsContent.map(
            ({
              tabName,
              showSearchBox,
              title,
              searchPlaceholder = "Search",
              searchOptions,
              popularOptions,
              onSelect,
            }) => {
              return (
                <TabsContent
                  key={tabName}
                  value={tabName}
                  className="flex flex-col items-center gap-8 w-full"
                >
                  {showSearchBox && (
                    <div className="h-8.5 sm:h-16 w-full max-w-[834px]">
                      <Combobox
                        list={searchOptions}
                        placeholder={searchPlaceholder}
                        onChange={(v) => {
                          console.log(v);
                          if (onSelect) {
                            onSelect(v as string);
                          }
                        }}
                        className="w-full h-full justify-between bg-[#F4FAFF] border-0 focus-visible:ring-0 hover:bg-[#F4FAFF] rounded-md pt-3 !text-[12px] sm:!text-lg"
                      />
                    </div>
                  )}
                  {title && (
                    <p className="text-center text-black/50 text-[12px] sm:text-base leading-[26px]">
                      {title}
                    </p>
                  )}

                  <nav className="flex justify-center text-left flex-wrap gap-y-4 sm:gap-y-7 text-nowrap divide-x divide-[#E1E1E1]">
                    {popularOptions?.map(({ href, name }: navItem) => (
                      <Link
                        key={name}
                        href={href}
                        className="transition-colors hover:text-primary px-[13px] sm:px-9 text-[#5D5D5D] text-[13px] sm:text-xl leading-6 pt-1"
                      >
                        {name}
                      </Link>
                    ))}
                  </nav>
                </TabsContent>
              );
            }
          )}
        </Card>
        {showOthers && otherOptions.length > 0 && (
          <div className="flex flex-col md:flex-row gap-2.5 items-center text-xs md:text-lg text-[#4C4C4C] mt-4">
            <div>
              <span className="font-medium">{otherTitle}</span>
              <span className="mx-1 text-gray-400 px-2">-</span>
            </div>
            <div className="flex flex-wrap ">
              {otherOptions.map(({ name, href }, index, arr) => (
                <div key={name} className="flex items-baseline font-medium">
                  <Link href={href} className="text-[#3575CF]">
                    {name}
                  </Link>
                  {index < arr.length - 1 && (
                    <span className="mx-2 size-1.5 shrink-0 bg-[#E5E5E5] rounded-full" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </Tabs>
    </div>
  );
};

export default ExploreProfileBy;
