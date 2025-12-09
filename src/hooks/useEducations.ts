import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export type TEducation = {
  _id: string;
  name: string;
  slug: string;
};

export const useEducations = () => {
  return useQuery<TEducation[]>({
    queryKey: ["educations"], // cache key
    queryFn: async () => {
      const { data } = await api.get("/educations");
      return data.data as TEducation[]; // return only useful data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
