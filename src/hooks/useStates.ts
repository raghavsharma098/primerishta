import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export type TState = {
  _id: string;
  name: string;
  slug: string;
  isActive: boolean;
  isPopular: boolean;
  type: string;
};

export const useStates = ({ country }: { country?: string }) => {
  return useQuery<TState[]>({
    queryKey: ["states", country], // cache key
    queryFn: async () => {
      const { data } = await api.get("/states", { params: { country } });
      return data.data as TState[]; // return only useful data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
