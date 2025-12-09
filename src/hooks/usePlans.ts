import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export type TPlan = {
  _id: string;
  title: string;
  description: string;
  features: [{ value: string; _id: string }];
  isPopular: boolean;
  isActive: boolean;
  billingPeriod: string;
  durationInDays: number | null;
  pricing: {
    country: {
      _id: string;
      name: string;
      code: string;
      currency: string;
    };
    price: number;
  };
};

export const usePlans = () => {
  return useQuery<TPlan[]>({
    queryKey: ["plans"], // cache key
    queryFn: async () => {
      const { data } = await api.get("/plans");
      return data.data as TPlan[]; // return only useful data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
