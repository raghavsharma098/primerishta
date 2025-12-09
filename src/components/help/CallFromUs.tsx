"use client";
import React, { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader } from "../ui/card";
import { Input } from "../ui/input";
import Combobox from "../Combobox";
import { Button } from "../ui/button";
import Image from "next/image";
import uspImage from "@/images/usp.png";
import { allCountries } from "@/lib/data";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { toast } from "sonner";
import Spinner from "../Spinner";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const FormSchema = z.object({
  name: z.string().nonempty("Name is required"),
  email: z.email("Email is invalid"),
  countryCode: z.string(),
  phone: z
    .string()
    .nonempty("Phone is required")
    .refine((val) => /^\d+$/.test(val), {
      message: "Phone must contain only digits",
    })
    .min(10, "Phone must be 10 digit")
    .max(10, "Phone must have 10 digit"),
});

type FormSchemaValue = z.infer<typeof FormSchema>;

const defaultValues = {
  name: "",
  email: "",
  phone: "",
  countryCode: "US",
};

const CallFromUs = () => {
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues,
  });
  const countriesList = useMemo(() => {
    return allCountries.map((item) => ({
      value: item.code,
      label: item.dial_code,
      name: item.name,
      image: `https://flagcdn.com/w40/${item.code.toLowerCase()}.png`,
    }));
  }, []);

  const onSubmit = async (data: FormSchemaValue) => {
    setIsLoading(true);
    const phoneCode = allCountries.find(
      (item) => item.code === data.countryCode
    )?.dial_code;

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ ...data, phoneCode }),
        }
      );

      await res.json();
      if (res.status === 200) {
        form.reset(defaultValues);
        toast("Success! Your request is submitted.", {
          position: "top-right",
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-[734px] py-4 md:py-16 px-[var(--padding-mb)]">
      <h2 className="text-2xl md:text-[40px] font-light text-black text-center">
        Get a <br />
        <span className="font-semibold text-primary">call from Us</span>
      </h2>
      <p className="text-sm md:text-lg font-light text-black text-center mt-2 md:px-4">
        Ready to meet your soulmate? Get a free call back from Primerishta
        Matrimony and start your journey today.
      </p>

      <Card className="w-full py-5 md:px-10 shadow-none md:shadow-md border-0 md:border-[#D5D5D587]/53 bg-[#FBFBFB] mt-4 md:mt-8">
        <CardHeader className="hidden md:block border-b-1 border-[#D5D5D587] pb-3">
          <CardDescription className="text-sm font-light text-center text-black">
            Want expert help in finding your life partner? Fill out the form and
            let Primerishta Matrimony guide your way to meaningful connections.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="flex items-center max-md:flex-col-reverse gap-9 p-0">
              <div className="w-full md:flex-1 flex flex-col gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Name *</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="text"
                          className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 placeholder:text-[#B2B2B2] bg-white"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Email *</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 placeholder:text-[#B2B2B2] bg-white"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-sm">
                    Your Phone *
                  </label>
                  <div className="flex gap-2">
                    <FormField
                      control={form.control}
                      name="countryCode"
                      render={({ field }) => (
                        <FormItem className="w-[45%]">
                          <FormControl>
                            <Combobox
                              {...field}
                              className="h-11.5 px-0 rounded-sm has-[>svg]:px-2"
                              placeholder="Select"
                              searchField="label"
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
                                        selectedValue === item.value
                                          ? ""
                                          : "text-gray-500"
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
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              {...field}
                              className="py-5 pt-6 w-full rounded-sm !text-base placeholder:text-base focus-visible:ring-0 placeholder:text-[#B2B2B2] bg-white"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* security captch */}
                {/* <div className="hidden md:flex flex-col gap-2">
              <label htmlFor="captch" className="text-sm">
                Security Captcha *
              </label>
              <div className="flex gap-2">
                <div className="h-11 w-full max-w-[30%] bg-[#D9D9D9] rounded-sm"></div>
                <Input
                  type="text"
                  id="captch"
                  className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 placeholder:text-[#B2B2B2] bg-white w-full"
                />
              </div>
            </div> */}
                {isLoading ? (
                  <div className="max-md:w-full bg-primary hover:bg-primary/90 text-white py-3 px-10 rounded-sm cursor-pointer flex justify-center">
                    <Spinner className="h-5 w-5" />
                  </div>
                ) : (
                  <Button
                    variant="default"
                    className="text-base font-semibold bg-primary hover:bg-primary/90 text-white py-5 pt-6 px-2.5 rounded-sm cursor-pointer mt-2"
                  >
                    Submit
                  </Button>
                )}
              </div>
              <div className="hidden md:block relative w-full md:flex-1 aspect-[334/254] overflow-hidden rounded-lg">
                <Image
                  src={uspImage}
                  alt="USP Image"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </CardContent>
          </form>
        </Form>
      </Card>
    </div>
  );
};

export default CallFromUs;
