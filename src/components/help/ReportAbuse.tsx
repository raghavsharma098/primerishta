"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import Combobox from "../Combobox";
import { Checkbox } from "../ui/checkbox";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import Spinner from "../Spinner";

const maxFileSize = 2 * 1024 * 1024; // 2MB
const acceptImageTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const ReportAbuseFormSchema = z.object({
  name: z
    .string()
    .nonempty("Name is required")
    .min(3, "Name should be at least 3 characters"),
  email: z.email("Invalid email address"),
  phone: z
    .string()
    .nonempty("Phone is required")
    .min(10, "Phone should be min 10 digits"),
  issueType: z.string().nonempty("Type of issue is required"),
  attachment: z
    .instanceof(File)
    .refine((file) => acceptImageTypes.includes(file.type), {
      error: "Only jpg, jpeg, png, and webp files are accepted.",
    })
    .refine((file) => file.size <= maxFileSize, {
      error: "File size should not exceed 2MB",
    })
    .optional()
    .nullable(),

  detail: z.string().optional(),
  consent: z.boolean().refine((value) => value === true, {
    error: "You must agree to the consent",
  }),
});

type ReportAbuseFormValue = z.infer<typeof ReportAbuseFormSchema>;
const defaultValues: ReportAbuseFormValue = {
  name: "",
  email: "",
  phone: "",
  issueType: "",
  detail: "",
  consent: false,
  attachment: null,
};

const ReportAbuseForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<ReportAbuseFormValue>({
    resolver: zodResolver(ReportAbuseFormSchema),
    defaultValues,
  });

  const onSubmit = async (data: ReportAbuseFormValue) => {
    const { name, phone, email, consent, issueType, detail, attachment } = data;

    setIsLoading(true);

    const formData = new FormData();

    formData.append("name", name);
    formData.append("phone", phone);
    formData.append("email", email);
    formData.append("detail", detail?.toString() || "");
    formData.append("issueType", issueType);
    formData.append("consent", consent.toString());
    if (attachment) {
      formData.append("attachment", attachment);
    }

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/reportAbuse`,
        {
          method: "POST",
          body: formData,
        }
      );

      await res.json();
      if (res.status === 200) {
        form.reset(defaultValues);
      }
      toast("Success! Your report is submitted.", {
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
          <CardDescription className="text-xs md:text-sm font-light text-center text-black md:px-14">
            Please feel free to post your questions, comments and suggestions.
            We are eager to assist you and serve you better.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <CardContent className="grid grid-cols-2 gap-6 max-md:gap-x-3 px-4 md:px-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Name *</FormLabel>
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
                        className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 placeholder:text-[#B2B2B2] bg-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="issueType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type of Issue *</FormLabel>
                    <FormControl>
                      <Combobox
                        {...field}
                        className="h-11.5 has-[>svg]:px-2 bg-white"
                        searchField="label"
                        placeholder=""
                        classNames={{
                          placeholder: "xl:text-base",
                          selected: "xl:text-base",
                        }}
                        list={[
                          {
                            label: "Fake Profile",
                            value: "Fake Profile",
                          },
                          {
                            label: "Misuse",
                            value: "Misuse",
                          },
                          {
                            label: "Offensive Content",
                            value: "Offensive Content",
                          },
                          {
                            label: "Harassment",
                            value: "Harassment",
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
                  <FormItem className="col-span-2">
                    <FormLabel>Upload Screenshot / Evidence</FormLabel>
                    <FormControl>
                      <Input
                        onBlur={field.onBlur}
                        name={field.name}
                        onChange={(e) =>
                          field.onChange(e.target.files?.[0] || null)
                        }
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
                    <FormLabel>Details of the Complaint</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        className="resize-none rounded-sm !text-base placeholder:text-base focus-visible:ring-0 placeholder:text-[#B2B2B2] bg-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="consent"
                render={({ field }) => (
                  <FormItem className="col-span-2">
                    <div className="flex flex-row gap-2">
                      <FormControl>
                        <Checkbox
                          onBlur={field.onBlur}
                          name={field.name}
                          onCheckedChange={field.onChange}
                          checked={field.value}
                          ref={field.ref}
                          className="h-5 w-5 border-black data-[state=checked]:bg-black data-[state=checked]:text-white"
                        />
                      </FormControl>
                      <FormLabel className="text-muted-foreground text-sm mt-1">
                        I confirm that the information provided above is true to
                        the best of my knowledge.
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
        All reports are kept confidential. Our moderation team will review the
        details and take appropriate action, which may include warning,
        suspending, or permanently removing the reported profile. False or
        misleading reports may lead to account restrictions.
      </p>
    </>
  );
};

export default ReportAbuseForm;
