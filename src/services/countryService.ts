import api from "@/lib/axios";

export const getCountries = async () => {
  const { data } = await api.get("/country");
  return data;
};
