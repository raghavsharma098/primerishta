import React from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import Spinner from "@/components/Spinner";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import Combobox from "@/components/Combobox";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

import { ArrowUpFromLine, ChevronLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const EnquiryFormSchema = z.object({
  accountName: z.string().nonempty("Account number is requried"),
  bankName: z.string().nonempty("Bank name is required"),
  accountNumber: z.string().nonempty("Account number is required"),

  ifscCode: z.string().nonempty("IFSC code is required"),
  country: z.string().nonempty("Country is required"),
  address: z.string().nonempty("Address is required"),
  address2: z.string().nonempty("Address2 is required"),
  city: z.string().nonempty("City is required"),
  state: z.string().nonempty("State is required"),
  receipt: z.string().nonempty("Receipt is required"),
});

type EnquiryFormValue = z.infer<typeof EnquiryFormSchema>;

const defaultValues: EnquiryFormValue = {
  accountName: "",
  accountNumber: "",
  bankName: "",
  address: "",
  address2: "",
  country: "",
  city: "",
  ifscCode: "",
  state: "",
  receipt: "",
};

const BankForm = ({ callback = () => {} }: { callback?: () => void }) => {
  const form = useForm<EnquiryFormValue>({
    resolver: zodResolver(EnquiryFormSchema),
    defaultValues: defaultValues,
  });

  const onSubmit = async (data: EnquiryFormValue) => {
    console.log("DATa", data);
  };

  return (
    <Card className="w-full max-w-[820px] bg-white ">
      <CardContent className="md:py-10 md:px-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-3 md:gap-5 space-y-2">
              <div className="md:col-span-2 text-lg md:text-2xl font-medium -mb-2 flex gap-2 items-center">
                <Button
                  variant="ghost"
                  type="button"
                  onClick={() => callback()}
                  className="hover:bg-transparent cursor-pointer !p-0"
                >
                  <ChevronLeft className="!w-4 !h-4 md:!w-6 md:!h-6" />
                </Button>{" "}
                <span className="mt-1">Bank information</span>
              </div>
              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Combobox
                        className="h-11.5 has-[>svg]:px-2 bg-white"
                        searchField="label"
                        placeholder="Country"
                        classNames={{
                          placeholder: "xl:text-base",
                          selected: "xl:text-base",
                        }}
                        {...field}
                        list={[
                          {
                            label: "USA",
                            value: "usa",
                          },
                          {
                            label: "Canada",
                            value: "canada",
                          },
                          {
                            label: "UAE",
                            value: "uae",
                          },
                          {
                            label: "India",
                            value: "india",
                          },
                        ]}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="hidden md:block col-span-1"></div>

              <FormField
                control={form.control}
                name="accountName"
                render={({ field }) => (
                  <FormItem className="col-span-1">
                    <FormControl>
                      <Input
                        {...field}
                        type="text"
                        placeholder="Account Name"
                        className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="bankName"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Bank Name"
                        className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="accountNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Account Number"
                        className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="ifscCode"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="IFSC Code"
                        className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Address"
                        className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="address2"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Address2"
                        className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="country"
                        className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="state"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="state"
                        className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <p className="md:col-span-2 text-lg md:text-2xl font-medium -mb-4">
                Upload Receipt
              </p>
              <FormField
                control={form.control}
                name="receipt"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormControl>
                      <InputGroup className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white">
                        <InputGroupInput {...field} placeholder="Upload here" />
                        <InputGroupAddon align="inline-end">
                          <InputGroupButton
                            size="icon-sm"
                            className="cursor-pointer"
                          >
                            <ArrowUpFromLine />
                          </InputGroupButton>
                        </InputGroupAddon>
                      </InputGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="w-full">
              {form.formState.isSubmitting ? (
                <div className="w-full bg-[#47B973] hover:bg-[#47B973]/90 text-white py-3 px-10 rounded-sm cursor-pointer flex justify-center">
                  <Spinner className="h-5 w-5" />
                </div>
              ) : (
                <Button
                  variant="default"
                  type="submit"
                  className="w-full md:text-lg font-medium bg-[#47B973] hover:bg-[#47B973]/90 text-white py-5 pt-6 px-6 rounded-sm cursor-pointer"
                >
                  Pay Now
                </Button>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default BankForm;
