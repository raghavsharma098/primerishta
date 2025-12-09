import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import Combobox from "../Combobox";
import { Checkbox } from "../ui/checkbox";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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

const fileSizeLimit = 2 * 1024 * 1024; // 2MB
const AcceptImageTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const EnquiryFormSchema = z.object({
  name: z
    .string()
    .nonempty("Name is requried")
    .min(3, "Name should be at least 3 characters"),
  email: z.email("Invalid email"),
  phone: z
    .string()
    .nonempty("Phone is required")
    .refine((val) => /^\d+$/.test(val), {
      message: "Phone must contain only digits",
    })
    .min(10, "Phone must be 10 digit")
    .max(10, "Phone must have 10 digit"),
  organization: z
    .string()
    .nonempty("Organization name is required")
    .min(3, "Organization name should be at least 3 characters"),
  enquiryType: z.string().nonempty("Enquiry type is required"),
  attachment: z
    .instanceof(File)
    .optional()
    .refine((file) => AcceptImageTypes.includes(file?.type || ""), {
      error: "Only jpg, jpeg, png, and webp files are accepted.",
    })
    .refine((file) => file && file?.size <= fileSizeLimit, {
      error: "File size should not exceed 2MB",
    })
    .nullable(),
  detail: z.string().optional(),
  terms: z.boolean().refine((val) => val === true, {
    error: "You must agree to the consent",
  }),
});

type EnquiryFormValue = z.infer<typeof EnquiryFormSchema>;

const defaultValues = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  enquiryType: "",
  detail: "",
  attachment: null,
  terms: false,
};

const BusinessEnquiryForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<EnquiryFormValue>({
    resolver: zodResolver(EnquiryFormSchema),
    defaultValues: defaultValues,
  });

  const onSubmit = async (data: EnquiryFormValue) => {
    const {
      name,
      phone,
      email,
      detail,
      enquiryType,
      organization,
      terms,
      attachment,
    } = data;

    setIsLoading(true);

    const formData = new FormData();

    formData.append("name", name);
    formData.append("phone", phone);
    formData.append("email", email);
    if (detail) {
      formData.append("detail", detail?.toString());
    }
    formData.append("enquiryType", enquiryType);
    formData.append("organization", organization);
    formData.append("terms", terms.toString());
    if (attachment) {
      formData.append("attachment", attachment);
    }

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/enquiry`,
        {
          method: "POST",
          body: formData,
        }
      );

      await res.json();
      if (res.status === 200) {
        form.reset(defaultValues);
      }
      toast("Success! Your request is submitted.", {
        position: "top-right",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Card className="w-full  py-6 shadow-md md:border-[#D5D5D587]/53 bg-[#FBFBFB]">
        <CardHeader className="border-b-1 border-[#D5D5D587] pb-3">
          <CardDescription className="text-xs md:text-sm font-light text-center text-black px-2 md:px-4">
            We welcome partnerships, collaborations, and business opportunities
            that can help us serve our members better. Please fill out the form
            below, and our team will get back to you shortly.
          </CardDescription>
        </CardHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <CardContent className="grid grid-cols-2 gap-3 md:gap-5 px-4 md:px-8">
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
                        className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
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
                        className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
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
                    <FormLabel>Your Phone *</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="tel"
                        className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="organization"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Organization Name *</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="tel"
                        className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="enquiryType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type of Enquiry *</FormLabel>
                    <FormControl>
                      <Combobox
                        className="h-11.5 has-[>svg]:px-2 bg-white"
                        searchField="label"
                        placeholder=""
                        classNames={{
                          placeholder: "xl:text-base",
                          selected: "xl:text-base",
                        }}
                        {...field}
                        list={[
                          {
                            label: "Partnership",
                            value: "Partnership",
                          },
                          {
                            label: "Advertising",
                            value: "Advertising",
                          },
                          {
                            label: "Event Collaboration",
                            value: "Event Collaboration",
                          },
                          {
                            label: "Media",
                            value: "Media",
                          },
                          {
                            label: "Other",
                            value: "Other",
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
                name="attachment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Upload Screenshot</FormLabel>
                    <FormControl>
                      <Input
                        onBlur={field.onBlur}
                        onChange={(e) => {
                          field.onChange(e.target.files?.[0] || null);
                        }}
                        name={field.name}
                        ref={field.ref}
                        type="file"
                        accept="image/*"
                        className="h-11 file:h-11 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 placeholder:text-[#B2B2B2] bg-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="detail"
                render={({ field }) => (
                  <FormItem className="col-span-2">
                    <FormLabel>Details of Enquiry</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        className="resize-none rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="terms"
                render={({ field }) => (
                  <FormItem className="col-span-2">
                    <div className="flex flex-row gap-2 ">
                      <FormControl>
                        <Checkbox
                          onBlur={field.onBlur}
                          onCheckedChange={field.onChange}
                          name={field.name}
                          ref={field.ref}
                          checked={field.value}
                          className="h-5 w-5 border-black data-[state=checked]:bg-black data-[state=checked]:text-white"
                        />
                      </FormControl>
                      <FormLabel className="text-muted-foreground text-sm mt-1 w-full">
                        I agree to be contacted by the Prime Rishta team
                        regarding my enquiry.
                      </FormLabel>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex max-md:flex-col-reverse max-md:gap-6 justify-between md:px-8">
              <h2 className="text-xs text-[#00000080]">
                FOR MORE DETAILS, CONTACT <br />
                E-mail: Info@primerishta.com
              </h2>
              {isLoading ? (
                <div className="max-md:w-full bg-[#6181FE] hover:bg-[#6181FE]/90 text-white py-3 px-10 rounded-sm cursor-pointer">
                  <Spinner className="h-5 w-5" />
                </div>
              ) : (
                <Button
                  variant="default"
                  type="submit"
                  className="max-md:w-full text-lg font-medium bg-[#6181FE] hover:bg-[#6181FE]/90 text-white py-5 pt-6 px-6 rounded-sm cursor-pointer"
                >
                  Submit
                </Button>
              )}
            </CardFooter>
          </form>
        </Form>
      </Card>
      <p className="text-xs text-[#00000080] mt-6 px-2">
        All business enquiries are kept confidential. Our team will review your
        request and respond at the earliest possible.
      </p>
    </>
  );
};

export default BusinessEnquiryForm;
