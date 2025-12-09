import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export type TContacts = {
  _id: string;
  country: {
    name: string;
    flag: string;
  };
  contacts: {
    phone: string;
    whatsapp: string;
  };
  workingHours: {
    from: string;
    to: string;
    timeZone: string;
  };
  companyDetail: {
    name: string;
    gst: string;
    cin: string;
    pan: string;
    tan: string;
    address: string;
  };
  isActive: boolean;
};

type ContactResponse = {
  showFull: boolean;
  contacts: TContacts[];
};

export const useContacts = () => {
  return useQuery<ContactResponse>({
    queryKey: ["contacts"], // cache key
    queryFn: async () => {
      const { data } = await api.get("/contact");
      return data.data as ContactResponse; // return only useful data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes (avoid refetch too often)
    gcTime: 30 * 60 * 1000, // cache for 30 min even if unused
  });
};
