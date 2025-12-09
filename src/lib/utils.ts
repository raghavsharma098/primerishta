import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import api from "./axios";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type CountryPageType = {
  type: "country";
  country: string;
};
type ReligionPageType = {
  type: "religion";
  religion: string;
};
type LanguagePageType = {
  type: "language";
  language: string;
};
type CountryStatePageType = {
  type: "countryState";
  country: string;
  state: string;
};
type CountryReligionPageType = {
  type: "countryReligion";
  country: string;
  religion: string;
};
type CountryLanguagePageType = {
  type: "countryLanguage";
  country: string;
  language: string;
};
type CountryProfessionPageType = {
  type: "countryProfession";
  country: string;
  profession: string;
};
type CountryEducationPageType = {
  type: "countryEducation";
  country: string;
  education: string;
};

type DynamicPageParams =
  | CountryPageType
  | ReligionPageType
  | LanguagePageType
  | CountryStatePageType
  | CountryReligionPageType
  | CountryLanguagePageType
  | CountryProfessionPageType
  | CountryEducationPageType;

export function generatePageUrl(params: DynamicPageParams): string {
  let slug = "";

  switch (params.type) {
    case "country":
      slug = `/${params.country}-matrimony`;
      break;
    case "religion":
      slug = `/${params.religion}-matrimony`;
      break;
    case "language":
      slug = `/${params.language}-matrimony`;
      break;
    case "countryState":
      slug = `/${params.country}-${params.state}-matrimony`;
      break;
    case "countryReligion":
      slug = `/${params.religion}-${params.country}-matrimony`;
      break;
    case "countryLanguage":
      slug = `/${params.language}-${params.country}-matrimony`;
      break;
    case "countryProfession":
      slug = `/${params.country}-${params.profession}-matrimony`;
      break;
    case "countryEducation":
      slug = `/${params.country}-${params.education}-matrimony`;
      break;
  }

  return slug.toLowerCase().replace(/\s+/g, "-");
}

export type TUploadFolders = "profile" | "radio" | "general";
export type TUploadResponse = { url: string; public_id: string };

export const uploadToCloudinary = async (
  file: File,
  folder: TUploadFolders
): Promise<TUploadResponse> => {
  const formData = new FormData();
  formData.append("file", file);
  const res = await api.post(`/upload/${folder}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data.data;
};
