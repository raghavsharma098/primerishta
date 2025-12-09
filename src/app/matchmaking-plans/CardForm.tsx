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
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { InfoIcon } from "lucide-react";

const EnquiryFormSchema = z.object({
  cardNumber: z.string().nonempty("Card number is requried"),
  expiry: z.string().nonempty("Expiry date is required"),
  cvv: z.string().nonempty("CVV is required"),

  firstName: z.string().nonempty("First name is required"),
  lastName: z.string().nonempty("Last name is required"),

  country: z.string().nonempty("Country is required"),
  address: z.string().nonempty("Address is required"),
  city: z.string().nonempty("City is required"),
  state: z.string().nonempty("State is required"),
  zipCode: z.string().nonempty("ZipCode is required"),
});

type EnquiryFormValue = z.infer<typeof EnquiryFormSchema>;

const defaultValues = {
  cardNumber: "",
  expiry: "",
  cvv: "",
  firstName: "",
  lastName: "",
  country: "",
  address: "",
  city: "",
  state: "",
  zipCode: "",
};

const CardForm = () => {
  const form = useForm<EnquiryFormValue>({
    resolver: zodResolver(EnquiryFormSchema),
    defaultValues: defaultValues,
  });

  const onSubmit = async (data: EnquiryFormValue) => {
    console.log("DATa", data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-2 gap-3 md:gap-5 space-y-2">
          <p className="col-span-2 text-2xl font-medium -mb-4">
            Credit card information
          </p>

          <FormField
            control={form.control}
            name="cardNumber"
            render={({ field }) => (
              <FormItem className="col-span-1">
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="Card number"
                    className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-2 gap-3 md:gap-5">
            <FormField
              control={form.control}
              name="expiry"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Expiry (dd/mm/yyyy)"
                      className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="cvv"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <InputGroup className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white">
                      <InputGroupInput {...field} placeholder="CVV" />
                      <InputGroupAddon align="inline-end">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <InputGroupButton
                                variant="ghost"
                                aria-label="Info"
                                size="icon-xs"
                              >
                                <InfoIcon />
                              </InputGroupButton>
                            </TooltipTrigger>
                            <TooltipContent className="bg-black">
                              <p>Password must be at least 8 characters</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </InputGroupAddon>
                    </InputGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <p className="col-span-2 text-2xl font-medium -mb-4">
            Billing information
          </p>
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    type="tel"
                    placeholder="First Name"
                    className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    type="tel"
                    placeholder="Last Name"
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
          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    type="tel"
                    placeholder="Address"
                    className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="col-span-2 grid grid-cols-3 gap-3 md:gap-5">
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      type="tel"
                      placeholder="City"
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
                    <Combobox
                      className="h-11.5 has-[>svg]:px-2 bg-white"
                      searchField="label"
                      placeholder="State"
                      classNames={{
                        placeholder: "xl:text-base",
                        selected: "xl:text-base",
                      }}
                      {...field}
                      list={[
                        {
                          label: "State1",
                          value: "state1",
                        },
                        {
                          label: "State2",
                          value: "state2",
                        },
                        {
                          label: "State3",
                          value: "state3",
                        },
                        {
                          label: "State4",
                          value: "state4",
                        },
                      ]}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="zipCode"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      type="tel"
                      placeholder="ZipCode"
                      className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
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
              className="w-full text-lg font-medium bg-[#47B973] hover:bg-[#47B973]/90 text-white py-5 pt-6 px-6 rounded-sm cursor-pointer"
            >
              Pay Now
            </Button>
          )}
        </div>
      </form>
    </Form>
  );
};

export default CardForm;
