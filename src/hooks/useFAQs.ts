import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import { ReactNode } from "react";

export type TFAQ = {
  _id: string;
  topic: string;
  slug: string;
  heading: string;
  description: string;
  faqs: [
    {
      _id: string | number;
      question: string;
      answer: string | ReactNode;
      order: number;
    }
  ];
  isActive: boolean;
};

export const useFAQs = (search?: string) => {
  return useQuery<TFAQ[]>({
    queryKey: ["states", search], // cache key
    queryFn: async () => {
      const { data } = await api.get("/faqs", { params: { search } });
      return data.data as TFAQ[]; // return only useful data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
