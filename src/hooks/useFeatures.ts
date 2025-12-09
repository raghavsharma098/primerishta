import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export type TPlanFeature = {
  _id: string;
  category: string;
  plans: [
    {
      _id: string;
      feature: string;
      included: boolean;
      plan: {
        _id: string;
        title: string;
        isPopular: boolean;
        isActive: boolean;
      };
    }
  ];
  order: number;
  isActive: boolean;
};

export const usePlanFeatures = () => {
  return useQuery<TPlanFeature[]>({
    queryKey: ["planFeatures"], // cache key
    queryFn: async () => {
      const { data } = await api.get("/plans/feature");
      return data.data as TPlanFeature[]; // return only useful data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
