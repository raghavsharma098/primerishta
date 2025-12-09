import React, { useState } from "react";
import { Popover, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { CalendarIcon } from "lucide-react";
import { PopoverContent } from "@radix-ui/react-popover";
import { Calendar } from "./ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Card } from "./ui/card";

type DatePickerProps = {
  date: Date | undefined;
  setDate: (d: Date | undefined) => void;
  placeholder?: string;
};

const DatePicker = ({
  date,
  setDate,
  placeholder = "Pick a date",
}: DatePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover onOpenChange={setIsOpen} open={isOpen}>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={cn(
            "w-full h-11 pl-3 text-left font-normal text-base",
            !date && "text-[#B2B2B2]"
          )}
        >
          <span className="pt-1 ">
            {date ? format(date, "PPP") : placeholder}
          </span>
          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Card className="p-0 overflow-hidden">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            onDayClick={() => setIsOpen(false)}
            disabled={(date) =>
              date > new Date() || date < new Date("1900-01-01")
            }
            defaultMonth={date}
            showOutsideDays
          />
        </Card>
      </PopoverContent>
    </Popover>
  );
};

export default DatePicker;
