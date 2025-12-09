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
} from "../ui/form";
import { toast } from "sonner";
import Spinner from "../Spinner";

const maxFileSize = 2 * 1024 * 1024; // 2MB
const acceptImageTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

const FeedbackFormSchema = z.object({
  name: z
    .string()
    .nonempty("Name is required")
    .min(3, "Name should be at least 3 characters"),
  email: z.email("Invalid email"),
  phone: z.string().nonempty("Phone is required").min(10, "Phone min 10 digit"),
  feedbackType: z.string().nonempty("Feedback type is required"),
  attachment: z
    .instanceof(File)
    .refine((file) => acceptImageTypes.includes(file.type), {
      error: "Only jpg, jpeg, png, and webp files are accepted.",
    })
    .refine((file) => file && file.size <= maxFileSize, {
      error: "File size should not exceed 2MB",
    })
    .optional()
    .nullable(),
  feedback: z.string().optional(),
  consent: z.boolean().refine((value) => value === true, {
    error: "You must agree to the consent",
  }),
});

type FeedbackFormValue = z.infer<typeof FeedbackFormSchema>;

const defaultValues: FeedbackFormValue = {
  name: "",
  email: "",
  phone: "",
  feedbackType: "",
  feedback: "",
  attachment: null,
  consent: false,
};

const FeedbackForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<FeedbackFormValue>({
    resolver: zodResolver(FeedbackFormSchema),
    defaultValues,
  });

  const onSubmit = async (data: FeedbackFormValue) => {
    const { name, phone, email, consent, feedbackType, feedback, attachment } =
      data;

    setIsLoading(true);

    const formData = new FormData();

    formData.append("name", name);
    formData.append("phone", phone);
    formData.append("email", email);
    formData.append("feedback", feedback?.toString() || "");
    formData.append("feedbackType", feedbackType);
    formData.append("consent", consent.toString());
    if (attachment) {
      formData.append("attachment", attachment);
    }

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/feedback`,
        {
          method: "POST",
          body: formData,
        }
      );

      await res.json();
      if (res.status === 200) {
        form.reset(defaultValues);
      }
      toast("Success! Your feedback is submitted.", {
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
            We value your thoughts! Your feedback helps us improve your
            matchmaking experience and provide better services. Please take a
            moment to share your suggestions, concerns, or appreciation with us.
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
                name="feedbackType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type of Feedback *</FormLabel>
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
                            label: "Website Experience",
                            value: "Website Experience",
                          },
                          {
                            label: "Profile Search",
                            value: "Profile Search",
                          },
                          {
                            label: "Customer Support",
                            value: "Customer Support",
                          },
                          {
                            label: "Success Story",
                            value: "Success Story",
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
                    <FormLabel>Upload Screenshot</FormLabel>
                    <FormControl>
                      <Input
                        onBlur={field.onBlur}
                        name={field.name}
                        onChange={(e) => field.onChange(e.target.files?.[0])}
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
                name="feedback"
                render={({ field }) => (
                  <FormItem className="col-span-2">
                    <FormLabel>Your Feedback / Suggestions</FormLabel>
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
                        I agree to share my feedback with the Prime Rishta team
                        for service improvement.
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
        Your feedback is confidential and will only be used to improve our
        services. We truly appreciate your time and input.
      </p>
    </>
  );
};

export default FeedbackForm;
