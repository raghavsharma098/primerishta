"use client";

import React, { ReactNode, useCallback, useMemo, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import useMedia from "use-media";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import Image from "next/image";

type listType = {
  value: string | number;
  label: string | number;
  name?: string;
  image?: string;
  icon?: ReactNode;
};

type ItemRendererProps = {
  item: listType;
  selectedValue: string | number | null;
};

type ItemRenderer = (props: ItemRendererProps) => React.ReactNode;

type comboboxType = {
  list: Array<listType>;
  placeholder?: string;
  isDialog?: boolean | "web" | "mobile";
  searchAble?: boolean;
  searchField?: "value" | "label";
  value?: string;
  className?: string;
  classNames?: { icon?: string; placeholder?: string; selected?: string };
  onChange?: (e: string | number) => void;
  renderItem?: ItemRenderer;
  renderTrigger?: (props: {
    value: string | number;
    selectedItem: listType;
    open: boolean;
    placeholder: string;
  }) => ReactNode;
};

const defaultItemRenderer: ItemRenderer = ({ item, selectedValue }) => (
  <div
    className={cn(
      "w-full flex pt-1 text-sm xl:text-lg text-gray-500",
      selectedValue === item.value ? "text-black" : ""
    )}
  >
    {item.label}
    <Check
      className={cn(
        "ml-auto",
        selectedValue === item.value ? "opacity-100" : "opacity-0"
      )}
    />
  </div>
);

const Combobox = ({
  list = [],
  placeholder = "Select",
  isDialog = "mobile",
  searchAble = true,
  searchField = "value",
  className,
  value = "",
  classNames,
  onChange = () => {},
  renderTrigger,
  renderItem = defaultItemRenderer,
}: comboboxType) => {
  const [open, setOpen] = useState(false);
  const isMobile = useMedia({ maxWidth: 767 });
  const listMap = new Map(list.map((item) => [item.value.toString(), item]));
  const selectedItem = useMemo(() => {
    return list.find((item) => item.value.toString() === value);
  }, [list, value]);

  const handleSelect = useCallback(
    (currentValue: string) => {
      if (currentValue === value) {
        setOpen(false);
        return;
      }
      // setValue(currentValue);
      onChange(currentValue);
      setOpen(false);
    },
    [onChange, value]
  );

  const renderCommand = () => (
    <Command
      filter={(value, search) => {
        const searchLower = search.toLowerCase();

        const valueLower = value?.toString().toLowerCase();
        if (searchField === "label") {
          const filterItem = listMap.get(value?.toString());
          const labelLower = filterItem?.label?.toString().toLowerCase() || "";
          const nameLower = filterItem?.name?.toString().toLowerCase() || "";
          return labelLower.includes(searchLower) ||
            nameLower.includes(searchLower)
            ? 1
            : 0;
        }

        return valueLower.includes(searchLower) ? 1 : 0;
      }}
    >
      {searchAble && (
        <CommandInput
          onValueChange={(v) => console.log("Search", v)}
          placeholder={placeholder}
          className="h-9 pt-5"
        />
      )}
      <CommandList>
        <CommandEmpty>No data found.</CommandEmpty>
        <CommandGroup>
          {list.map((item) => (
            <CommandItem
              className="w-full flex p-1"
              key={item.value}
              value={item.value.toString()}
              onSelect={handleSelect}
            >
              {renderItem({ item, selectedValue: value })}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  );

  const renderDefaultTrigger = () => {
    return (
      <Button
        variant="outline"
        aria-expanded={open}
        className={cn(
          "w-full h-full justify-between pt-3 text-primary-foreground",
          className
        )}
      >
        {value && selectedItem?.label ? (
          <div className="flex gap-1 items-center">
            {selectedItem.image && (
              <Image
                src={selectedItem.image}
                alt=""
                height={16}
                width={16}
                className={cn(
                  "h-3 w-3 xl:h-4 lg:w-4 object-cover object-center rounded-[3px]",
                  classNames?.icon
                )}
              />
            )}
            <span
              className={cn(
                "pt-1 text-sm md:text-base xl:text-lg font-normal",
                classNames?.selected
              )}
            >
              {selectedItem.label}
            </span>
          </div>
        ) : (
          <span
            className={cn(
              "!text-[#B2B2B2] text-sm md:text-base xl:text-lg font-normal pt-1",
              classNames?.placeholder
            )}
          >
            {placeholder}
          </span>
        )}
        <ChevronDown className="opacity-50" />
      </Button>
    );
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {renderTrigger
          ? renderTrigger({
              value,
              open,
              placeholder,
              selectedItem: selectedItem as listType,
            })
          : renderDefaultTrigger()}
      </PopoverTrigger>
      {isDialog === true || (isDialog === "mobile" && isMobile) ? (
        <CommandDialog
          open={open}
          onOpenChange={setOpen}
          showCloseButton={searchAble}
        >
          {renderCommand()}
        </CommandDialog>
      ) : (
        <PopoverContent className="h-full max-h-[var(--radix-popover-content-available-height)] p-0">
          {renderCommand()}
        </PopoverContent>
      )}
    </Popover>
  );
};

export default Combobox;
