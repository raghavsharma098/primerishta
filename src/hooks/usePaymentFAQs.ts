import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import { FaqType } from "@/components/FAQs";

export const usePaymentFAQs = () => {
  return useQuery<FaqType[]>({
    queryKey: ["paymentfaqs"], // cache key
    queryFn: async () => {
      const { data } = await api.get("/payments/faqs");
      return data.data as FaqType[]; // return only useful data
    },
    enabled: true,
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
