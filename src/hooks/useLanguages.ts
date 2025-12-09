import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export type TLanguage = {
  _id: string;
  name: string;
  slug: string;
};

export const useLanguages = () => {
  return useQuery<TLanguage[]>({
    queryKey: ["languages"], // cache key
    queryFn: async () => {
      const { data } = await api.get("/languages");
      return data.data as TLanguage[]; // return only useful data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
