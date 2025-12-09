import React, { useRef, useState } from "react";
import { Input } from "../ui/input";
import Combobox from "../Combobox";
import { ScrollArea } from "../ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "../ui/button";
import DatePicker from "../DatePicker";
import { ImageIcon, X } from "lucide-react";
import z from "zod";
import { useCountries } from "@/hooks/useCountries";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import api from "@/lib/axios";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import Spinner from "../Spinner";
import { toast } from "sonner";
import { AxiosError } from "axios";
import Image from "next/image";
import { uploadToCloudinary } from "@/lib/utils";
import { Textarea } from "../ui/textarea";

const FormSchema = z.object({
  brideName: z
    .string()
    .nonempty("Bride name is required")
    .min(3, "Bride name should be Min 3 characters"),
  groomName: z
    .string()
    .nonempty("Groom name is required")
    .min(3, "Groom name should be Min 3 characters"),
  country: z.string().nonempty("Country is required"),
  description: z.string().nonempty("Description is required"),
  email: z.email().nonempty("Email is required"),
  engagementDate: z
    .union([
      z.date().max(new Date(), "Engagement date cannot be in the future"),
      z.undefined(),
    ])
    .refine((val) => val !== undefined && val !== null, {
      message: "Engagement date is required",
    }),

  marriageDate: z
    .union([
      z.date().max(new Date(), "Marriage date cannot be in the future"),
      z.undefined(),
    ])
    .refine((val) => val !== undefined && val !== null, {
      message: "Marriage date is required",
    }),
  canPublishOnSocialMedia: z.boolean().optional(),
  canPublishOnWebsite: z.boolean().optional(),
  photo: z.url({ error: "Invalid photo url" }).nonempty("Photo is required"),
});

type FormValues = z.infer<typeof FormSchema>;
const defaultValues: FormValues = {
  brideName: "",
  groomName: "",
  description: "",
  country: "",
  email: "",
  engagementDate: undefined,
  marriageDate: undefined,
  canPublishOnSocialMedia: true,
  canPublishOnWebsite: true,
  photo: "",
};

const AddSuccessStoryForm = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (e: boolean) => void;
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { data: countries = [] } = useCountries();

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues,
    mode: "onChange",
  });

  const {
    control,
    reset,
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = form;

  const handleBoxClick = () => {
    if (!isUploading) {
      fileInputRef.current?.click();
    }
  };

  const onSubmit = async (data: FormValues) => {
    try {
      const response = await api.post("/stories", data, { timeout: 25000 });
      if (response.status === 201) {
        toast.success(response.data.message);
        // Reset the form
        reset(defaultValues);
        setOpen(false);
      } else {
        toast.warning(response.data.message);
      }
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      const msg =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong!";
      toast.error(msg);
    }
  };

  const handleFileUpload = async (file: File) => {
    try {
      setIsUploading(true);
      const res = await uploadToCloudinary(file, "profile");
      setValue("photo", res.url, { shouldValidate: true });
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      const msg =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong!";
      toast.error(msg);
    } finally {
      setIsUploading(false);
    }
  };
  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetContent className="w-full sm:max-w-lg [&>button]:p-2 [&>button]:rounded-full [&>button]:mt-2 [&>button]:mr-2 [&>button]:bg-white [&>button]:border-red-500 border">
        <ScrollArea className="h-dvh px-8 pb-4">
          <SheetHeader className=" px-0">
            <SheetTitle className="text-lg md:text-xl font-semibold text-primary-foreground pr-2">
              Share your success story and inspire others to find their best
              match !
            </SheetTitle>
          </SheetHeader>
          <Form {...form}>
            <form
              onSubmit={handleSubmit(onSubmit, (e) => console.log("EEE", e))}
              className="space-y-8"
            >
              <div className="w-full flex flex-col gap-8">
                {/* Groom Name */}
                <FormField
                  control={control}
                  name="groomName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Groom name (Male) *</FormLabel>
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
                {/* Bride Name */}
                <FormField
                  control={form.control}
                  name="brideName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bride name (Female) *</FormLabel>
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

                {/* Country */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address *</FormLabel>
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

                {/* Description */}
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description *</FormLabel>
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

                {/* Email Address */}

                <FormField
                  control={form.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Country Living in *</FormLabel>
                      <FormControl>
                        <Combobox
                          className="h-11.5 has-[>svg]:px-2 bg-white"
                          classNames={{
                            selected: "xl:text-base",
                            placeholder: "xl:text-base",
                          }}
                          placeholder="Select Country"
                          list={countries?.map(({ name, _id }) => ({
                            label: name,
                            value: _id,
                          }))}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Engagement Date */}
                <FormField
                  control={form.control}
                  name="engagementDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Engagement Date *</FormLabel>
                      <FormControl>
                        <DatePicker
                          date={field.value}
                          setDate={field.onChange}
                          placeholder="Select Engagement Date"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* Marriage date */}
                <FormField
                  control={form.control}
                  name="marriageDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Marriage Date *</FormLabel>
                      <FormControl>
                        <DatePicker
                          date={field.value}
                          setDate={field.onChange}
                          placeholder="Select Marriage Date"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* can publish story on website */}
                <FormField
                  control={form.control}
                  name="canPublishOnWebsite"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Can we publish your Story/ Photos on our website? *
                      </FormLabel>
                      <FormControl>
                        <Combobox
                          className="h-11.5 has-[>svg]:px-2 bg-white"
                          classNames={{
                            selected: "xl:text-base",
                            placeholder: "xl:text-base",
                          }}
                          searchField="label"
                          placeholder=""
                          list={[
                            {
                              label: "Yes",
                              value: "Yes",
                            },
                            {
                              label: "No",
                              value: "No",
                            },
                          ]}
                          {...field}
                          value={field.value ? "Yes" : "No"}
                          onChange={(value) => field.onChange(value === "Yes")}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* can publish story on social media */}
                <FormField
                  control={form.control}
                  name="canPublishOnSocialMedia"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Can we publish your Story/ Photos on Instagram /
                        Facebook?
                      </FormLabel>
                      <FormControl>
                        <Combobox
                          className="h-11.5 has-[>svg]:px-2 bg-white"
                          classNames={{
                            selected: "xl:text-base",
                            placeholder: "xl:text-base",
                          }}
                          searchField="label"
                          placeholder=""
                          list={[
                            {
                              label: "Yes",
                              value: "Yes",
                            },
                            {
                              label: "No",
                              value: "No",
                            },
                          ]}
                          {...field}
                          value={field.value ? "Yes" : "No"}
                          onChange={(value) => field.onChange(value === "Yes")}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* Upload Photos */}
                <FormField
                  control={form.control}
                  name="photo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Upload Photos *</FormLabel>
                      <FormControl>
                        <div>
                          {field.value ? (
                            <div className="relative w-fit">
                              <X
                                size={16}
                                onClick={() => setValue("photo", "")}
                                className="absolute cursor-pointer top-2 right-2 bg-[#5170AB] text-white rounded-full"
                              />
                              <Image
                                src={field.value}
                                alt=""
                                height={144}
                                width={144}
                                className="object-cover border border-dashed border-gray-300 w-full md:w-36 h-36 rounded-xl"
                              />
                            </div>
                          ) : (
                            <div
                              onClick={handleBoxClick}
                              className="cursor-pointer bg-[#F5FCFF] border border-dashed border-gray-300 w-full md:w-36 h-36 flex items-center justify-center rounded-xl hover:bg-[#F5FCFF]/90 transition"
                            >
                              {isUploading ? (
                                <Spinner />
                              ) : (
                                <ImageIcon className="h-8 w-8 text-[#5170AB]" />
                              )}
                            </div>
                          )}
                          <Input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            ref={fileInputRef}
                            onChange={(e) => {
                              if (!e.target.files?.length) return;
                              handleFileUpload(e.target.files?.[0]);
                            }}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="py-5 pt-6 w-full text-base font-semibold text-white cursor-pointer"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? <Spinner /> : "Submit Form"}
                </Button>
              </div>
            </form>
          </Form>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};

export default AddSuccessStoryForm;
