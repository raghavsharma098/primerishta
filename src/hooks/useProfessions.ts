import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export type TProfession = {
  _id: string;
  name: string;
  slug: string;
};

export const useProfessions = () => {
  return useQuery<TProfession[]>({
    queryKey: ["professions"], // cache key
    queryFn: async () => {
      const { data } = await api.get("/professions");
      return data.data as TProfession[]; // return only useful data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
