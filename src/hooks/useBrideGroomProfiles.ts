import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export type TBrideGroomProfile = {
  _id: string;
  name: string;
  image: string;
  religion: {
    _id: string;
    name: string;
  };
  caste: string;
  age: number;
  location: string;
  type: "bride" | "groom";
  country: {
    _id: string;
    name: string;
  };
  state: {
    _id: string;
    name: string;
  };
  languages: [
    {
      _id: string;
      name: string;
    }
  ];
  profession: {
    type: {
      _id: string;
      name: string;
    };
    detail: string;
  };
  education: {
    type: {
      _id: string;
      name: string;
    };
    detail: string;
  };
};

export const useBrideGroomProfiles = ({ filter }: { filter?: object }) => {
  return useQuery<TBrideGroomProfile[]>({
    queryKey: ["profiles", filter], // cache key
    queryFn: async () => {
      const { data } = await api.get("/profiles", { params: filter });
      return data.data as TBrideGroomProfile[]; // return only useful data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
