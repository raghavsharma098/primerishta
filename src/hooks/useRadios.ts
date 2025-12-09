import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export type TRadio = {
  _id: string;
  name: string;
  logo: string;
  country: {
    _id: string;
    name: string;
  };
  isActive: boolean;
};

export const useRatios = (country?: string) => {
  return useQuery<TRadio[]>({
    queryKey: ["radios", country], // cache key
    queryFn: async () => {
      const { data } = await api.get("/radios", { params: { country } });
      return data.data as TRadio[];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
