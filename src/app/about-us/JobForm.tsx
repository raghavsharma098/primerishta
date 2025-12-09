import Combobox from "@/components/Combobox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import React, { Dispatch, SetStateAction, useMemo, useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { allCountries } from "@/lib/data";
import { toast } from "sonner";
import Spinner from "@/components/Spinner";
import { ScrollArea } from "@/components/ui/scroll-area";

const maxFileSize = 5 * 1024 * 1024; // 2MB

const EnquiryFormSchema = z.object({
  name: z
    .string()
    .nonempty("Name is requried")
    .min(3, "Name should be at least 3 characters"),
  email: z.email(),
  contact: z.string().nonempty("Contact is required"),
  qualification: z.string().nonempty("Qualification is required"),
  country: z.string().nonempty("Country is required"),
  resume: z
    .instanceof(File)
    .refine((file) => file && file.size <= maxFileSize, {
      error: "File size should not exceed 5MB",
    })
    .nullable(),
  coverLetter: z.string().optional(),
});

type EnquiryFormValue = z.infer<typeof EnquiryFormSchema>;

const defaultValues = {
  name: "",
  email: "",
  contact: "",
  qualification: "",
  country: "IN",
  resume: null,
  coverLetter: "",
};

const JobForm = ({
  title = "",
  open = false,
  setState,
}: {
  title: string;
  open: boolean;
  setState: Dispatch<SetStateAction<boolean>>;
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<EnquiryFormValue>({
    resolver: zodResolver(EnquiryFormSchema),
    defaultValues: defaultValues,
  });

  const onSubmit = async (data: EnquiryFormValue) => {
    const {
      name,
      contact,
      email,
      country,
      qualification,
      resume,
      coverLetter,
    } = data;

    setIsLoading(true);

    const formData = new FormData();

    formData.append("name", name);
    formData.append("jobTitle", title);
    formData.append("contact", contact);
    formData.append("email", email);
    formData.append("coverLetter", coverLetter?.toString() || "");
    formData.append("country", country);
    formData.append("qualification", qualification);
    if (resume) {
      formData.append("resume", resume);
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/job`, {
        method: "POST",
        body: formData,
      });

      await res.json();
      if (res.status === 200) {
        form.reset(defaultValues);
        toast("Success! Your job application is submitted.", {
          position: "top-right",
        });
        setState(false);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const countriesList = useMemo(() => {
    return allCountries.map((item) => ({
      value: item.code,
      label: `${item.name} (${item.code})`,
    }));
  }, []);
  return (
    <Dialog open={open} onOpenChange={setState}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-normal text-center">
            Job Application
          </DialogTitle>
          {title && (
            <DialogTitle className="text-2xl md:text-[32px] font-semibold text-center">
              {title}
            </DialogTitle>
          )}
          <DialogDescription className="text-xs text-center font-light md:text-sm">
            If you&#39;re interested in partnering with PrimeRishta.com, the
            Leader in Online Matrimony and the Most Visited Matrimony Portal by
            Indians world over, please fill the form below.
          </DialogDescription>
          <Separator />
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <ScrollArea className="max-md:h-[23rem]">
              <div className="grid grid-cols-2 gap-3 md:gap-5 px-4 md:px-8 h-fit">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="max-md:col-span-2">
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
                    <FormItem className="max-md:col-span-2">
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
                  name="contact"
                  render={({ field }) => (
                    <FormItem className="max-md:col-span-2">
                      <FormLabel>Contact Number *</FormLabel>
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
                  name="qualification"
                  render={({ field }) => (
                    <FormItem className="max-md:col-span-2">
                      <FormLabel>Highest Qualification *</FormLabel>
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
                  name="country"
                  render={({ field }) => (
                    <FormItem className="max-md:col-span-2">
                      <FormLabel>Country *</FormLabel>
                      <FormControl>
                        <Combobox
                          className="h-11.5 has-[>svg]:px-2 bg-white z-50"
                          placeholder="Choose Country"
                          searchField="label"
                          classNames={{
                            placeholder: "xl:text-base",
                            selected: "xl:text-base",
                          }}
                          {...field}
                          list={countriesList}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="resume"
                  render={({ field }) => (
                    <FormItem className="max-md:col-span-2">
                      <FormLabel>Resume Upload*</FormLabel>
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
                  name="coverLetter"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel>Cover Letter</FormLabel>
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
              </div>
            </ScrollArea>

            <DialogFooter>
              <DialogClose asChild>
                <Button
                  className="text-sm max-md:w-full font-medium rounded-md px-8 py-2 pt-3 mt-3 cursor-pointer"
                  variant="outline"
                >
                  Cancel
                </Button>
              </DialogClose>
              {isLoading ? (
                <div className="max-md:w-full h-full bg-[#6181FE] text-white py-2 px-10 mt-3 rounded-sm cursor-pointer">
                  <Spinner className="h-5 w-5" />
                </div>
              ) : (
                <Button
                  className="text-sm max-md:w-full font-medium rounded-md text-white bg-[#6282FE] px-8 py-2 pt-3 mt-3 cursor-pointer"
                  type="submit"
                >
                  Apply
                </Button>
              )}
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default JobForm;
