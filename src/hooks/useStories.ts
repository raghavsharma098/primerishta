import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export type TStory = {
  _id: string;
  brideName: string;
  groomName: string;
  description: string;
  country: {
    _id: string;
    name: string;
  };
  email: string;
  engagementDate: string;
  marriageDate: string;
  canPublishOnSocialMedia: boolean;
  canPublishOnWebsite: boolean;
  photo: string;
  isActive: boolean;
  status: boolean;
  createdAt: string;
};

export const useStories = () => {
  return useQuery<TStory[]>({
    queryKey: ["stories"], // cache key
    queryFn: async () => {
      const { data } = await api.get("/stories");
      return data.data as TStory[]; // return only useful data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
