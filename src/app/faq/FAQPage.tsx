"use client";
import FAQSkeleton from "@/components/skeletons/FAQSkeleton";
import { useFAQs } from "@/hooks/useFAQs";
import { redirect } from "next/navigation";
const FAQDetail = () => {
  const { data: faqs = [], isLoading } = useFAQs();

  if (!isLoading && faqs.length) {
    redirect(`/faq/${faqs[0].slug}`);
  }

  return <FAQSkeleton />;
};

export default FAQDetail;
