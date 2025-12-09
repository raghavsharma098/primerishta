import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export type TCountry = {
  _id: string;
  name: string;
  code: string;
  slug: string;
};

export const useCountries = () => {
  return useQuery<TCountry[]>({
    queryKey: ["countries"], // cache key
    queryFn: async () => {
      const { data } = await api.get("/countries");
      return data.data as TCountry[]; // return only useful data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
