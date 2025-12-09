import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";
import { IDynamicPage } from "@/lib/types";

export const usePages = ({ slug }: { slug: string }) => {
  return useQuery<IDynamicPage>({
    queryKey: ["pagecontent", slug], // cache key
    queryFn: async () => {
      const { data } = await api.get("/pagecontent", { params: { slug } });
      return data.data as IDynamicPage; // return only useful data
    },
    enabled: !!slug,
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
