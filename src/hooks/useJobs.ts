import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export type TJob = {
  _id: string;
  title: string;
  location: string;
  jobType: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
  salaryRange: {
    min: number;
    max: number;
    currency: string;
  };
  isActive: boolean;
};

export const useJobs = (country?: string) => {
  return useQuery<TJob[]>({
    queryKey: ["jobs", country], // cache key
    queryFn: async () => {
      const { data } = await api.get("/job", { params: { country } });
      return data.data as TJob[];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
