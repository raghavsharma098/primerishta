import React, { FormEvent, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Combobox from "./Combobox";
import { allCountries } from "@/lib/data";
import { cn } from "@/lib/utils";
import config from "@/lib/config";
import { Check } from "lucide-react";
import Image from "next/image";

type PropTypes = {
  className?: string;
  btnClassName?: string;
  btnText?: string;
  accountForField?: {
    label?: string;
    placeholder?: string;
    initValue?: string | number;
  };
  nameField?: {
    label?: string;
    placeholder?: string;
    initValue?: string | number;
  };
  phoneField?: {
    label?: string;
    placeholder?: string;
    initValue?: string | number;
    countryCode?: string | number;
  };
};

const RegistrationForm = ({
  className,
  btnClassName,
  accountForField,
  nameField,
  phoneField,
  btnText = "Register FREE",
}: PropTypes) => {
  const {
    label: accountLabel = "For whom are you creating this account?",
    placeholder: accountPlaceholder = "Select account for",
    initValue: accountInitValue = "",
  } = accountForField || {};
  const {
    label: nameLabel = "Your name *",
    placeholder: namePlaceholder = "Enter full name",
    initValue: nameInitValue = "",
  } = nameField || {};
  const {
    label: phoneLabel = "Your number *",
    placeholder: phonePlaceholder = "Enter number",
    initValue: phoneInitValue = "",
    countryCode: phoneCountryCode = "IN",
  } = phoneField || {};

  const [form, setForm] = useState({
    accountFor: accountInitValue,
    name: nameInitValue,
    phone: phoneInitValue,
    countryCode: phoneCountryCode,
  });

  const handleChange = (value: string, name: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    //  Redirect in a new tab
    window.open(config.SIGNUP_URI, "_blank");

    const phoneCode = allCountries.find(
      (item) => item.code === form.countryCode
    )?.dial_code;

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/sendMail`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...form, phoneCode }),
      }
    );

    if (res.status === 200) {
      // reset the form
      setForm(() => ({
        accountFor: accountInitValue,
        name: nameInitValue,
        phone: phoneInitValue,
        countryCode: phoneCountryCode,
      }));
    }
  };

  const countriesList = useMemo(() => {
    return allCountries.map((item) => ({
      value: item.code,
      label: item.dial_code,
      name: item.name,
      image: `https://flagcdn.com/w40/${item.code.toLowerCase()}.png`,
    }));
  }, []);

  return (
    <div
      className={cn(
        "relative bg-black/65 p-4 md:p-1 lg:p-4 2xl:p-6 rounded-xl text-white w-full mx-auto flex flex-col md:flex-row items-center justify-center gap-5 md:gap-2 xl:gap-4 max-w-6xl",
        className
      )}
    >
      <div className="flex flex-col w-full xl:gap-2">
        <Label
          htmlFor="accountFor"
          className="text-xs xl:text-sm mb-1 text-start"
        >
          {accountLabel}
        </Label>
        <Combobox
          key="accountFor"
          className="h-9 xl:h-11 has-[>svg]:px-2"
          placeholder={accountPlaceholder}
          searchField="label"
          value={`${form.accountFor || ""}`}
          onChange={(value) => handleChange(value as string, "accountFor")}
          list={[
            { label: "MySelf", value: "self" },
            { label: "Son", value: "son" },
            { label: "Daughter", value: "daughter" },
            { label: "Sister", value: "sisiter" },
            { label: "Friend", value: "friend" },
            { label: "Relative", value: "relative" },
            { label: "Other", value: "other" },
          ]}
        />
      </div>
      <div className="flex flex-col w-full xl:gap-2">
        <Label htmlFor="name" className="text-xs xl:text-sm mb-1 text-start">
          {nameLabel}
        </Label>
        <Input
          type="text"
          id="name"
          name="name"
          value={form.name}
          onInput={(event: FormEvent<HTMLInputElement>) =>
            handleChange(event.currentTarget.value, "name")
          }
          placeholder={namePlaceholder}
          className="p-2 pt-3.5 rounded-[10px] bg-white text-black h-9 xl:h-11 md:text-base xl:text-lg focus-visible:border-0 focus-visible:ring-0 placeholder:text-[#B2B2B2]"
        />
      </div>
      <div className="flex flex-col w-full xl:gap-2">
        <Label htmlFor="mobile" className="text-xs xl:text-sm mb-1 text-start">
          {phoneLabel}
        </Label>
        <div className="flex items-center relative h-9 xl:h-11 border border-input rounded-[11px]">
          <Combobox
            key="countryCode"
            className="h-full w-auto max-w-25 px-0 rounded-none rounded-l-[10px] border-0 hover:bg-white has-[>svg]:px-2 "
            placeholder="Select"
            searchField="label"
            value={form.countryCode.toString()}
            onChange={(value) => handleChange(value as string, "countryCode")}
            list={countriesList}
            renderItem={({ item, selectedValue }) => {
              return (
                <>
                  {item.image && (
                    <Image
                      src={item.image}
                      alt=""
                      height={20}
                      width={20}
                      className="h-[12px] w-4 xl:h-[15px] xl:w-5 object-cover object-center rounded-[3px]"
                    />
                  )}
                  <div
                    className={cn(
                      "w-full flex pt-1 text-sm xl:text-lg ",
                      selectedValue === item.value ? "" : "text-gray-500"
                    )}
                  >
                    {`${item.name} ${item.label}`}
                    <Check
                      className={cn(
                        "ml-auto",
                        selectedValue === item.value
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />
                  </div>
                </>
              );
            }}
          />
          <div className="bg-white w-px h-full flex justify-center items-center border-0">
            <div className="mx-2 w-2px h-1/2  border-r-2 border-gray-300"></div>
          </div>
          <Input
            type="tel"
            name="phone"
            value={form.phone}
            onInput={(event: FormEvent<HTMLInputElement>) =>
              handleChange(event.currentTarget.value, "phone")
            }
            placeholder={phonePlaceholder}
            className="rounded-none p-2 pt-3.5 rounded-r-[10px] bg-white text-black h-full w-full !border-0 md:text-base xl:text-lg focus-visible:border-0 focus-visible:ring-0 placeholder:text-[#B2B2B2]"
          />
        </div>
      </div>

      <div className={cn("w-full lg:w-4/5", btnClassName)}>
        <Button
          variant="default"
          onClick={handleSubmit}
          className="bg-primary/90 hover:bg-primary text-white font-bold px-6 py-2 rounded-[10px] md:mt-4 xl:mt-8 cursor-pointer h-9 xl:h-11 w-full pt-3.5 md:text-xs xl:text-sm"
        >
          {btnText}
        </Button>
      </div>
    </div>
  );
};

export default RegistrationForm;
