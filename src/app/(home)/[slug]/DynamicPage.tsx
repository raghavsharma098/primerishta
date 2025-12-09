"use client";
import CountryPage from "@/app/(home)/[slug]/CountryPage";
import CountryReligion from "@/app/(home)/[slug]/CountryReligion";
import CountryLanguage from "@/app/(home)/[slug]/CountryLanguage";
import React, { useMemo } from "react";
import CountryProfession from "@/app/(home)/[slug]/ProfessionPage";
import CountryEducation from "@/app/(home)/[slug]/EducationPage";
import CountryState from "@/app/(home)/[slug]/CountryState";

import { notFound, useParams } from "next/navigation";
import { useCountries } from "@/hooks/useCountries";
import { usePages } from "@/hooks/usePages";
import UnderMaintenance from "@/components/UnderMaintenance";
import CountryPageSkeleton from "@/components/skeletons/CountryPageSkeleton";
import { useReligions } from "@/hooks/useReligions";
import Religion from "./ReligionPage";
import LanguagePage from "./LanguagePage";
import { generatePageUrl } from "@/lib/utils";
import { useLanguages } from "@/hooks/useLanguages";
import { useStates } from "@/hooks/useStates";
import { useProfessions } from "@/hooks/useProfessions";
import { useEducations } from "@/hooks/useEducations";

const CountrywisePage = () => {
  const params = useParams();
  let pageSlug = params?.slug as string;

  // check old url and redirect to new
  if (
    [
      "matrimony-canada",
      "matrimony-usa",
      "matrimony-india",
      "matrimony-uk",
      "matrimony-australia",
      "matrimony-newzealand",
      "matrimony-uae",
    ].includes(pageSlug)
  ) {
    const oldUrlParts = pageSlug.split("-");
    pageSlug = `${oldUrlParts[1]}-${oldUrlParts[0]}`;
  }

  const urlParts = pageSlug.split("-");
  const { data, isLoading } = usePages({ slug: pageSlug });
  const { data: countries = [] } = useCountries();
  const { data: religions = [] } = useReligions();
  const { data: languages = [] } = useLanguages();
  const { data: states = [] } = useStates({});
  const { data: professions = [] } = useProfessions();
  const { data: educations = [] } = useEducations();

  const country = countries.find(({ slug }) => urlParts.includes(slug));

  const fiterCountries = useMemo(
    () =>
      countries
        .filter(({ _id }) => _id !== country?._id)
        .map(({ name, slug }) => ({
          href: generatePageUrl({ type: "country", country: slug }),
          name,
          slug,
        })),
    [countries, country]
  );

  if (isLoading) {
    return <CountryPageSkeleton />;
  }

  if (!data) {
    return <UnderMaintenance />;
  }

  if (data?.pageType === "religion") {
    const religion =
      religions?.find(({ slug }) => urlParts.includes(slug)) || {};
    return <Religion content={data} religion={religion} />;
  }

  if (data?.pageType === "language") {
    const language =
      languages?.find(({ slug }) => urlParts.includes(slug)) || {};
    return <LanguagePage content={data} language={language} />;
  }

  if (!country) {
    return <UnderMaintenance />;
  }

  if (data?.pageType === "country") {
    return (
      <CountryPage country={country} data={data} countryList={fiterCountries} />
    );
  }

  if (data?.pageType === "countryReligion") {
    const [religionSlug] = urlParts;
    const religion = religions?.find(({ slug }) => slug === religionSlug) || {};
    return (
      <CountryReligion
        country={country}
        data={data}
        religion={religion}
        countryList={fiterCountries}
      />
    );
  }

  if (data?.pageType === "countryLanguage") {
    const language =
      languages?.find(({ slug }) => urlParts.includes(slug)) || {};
    return (
      <CountryLanguage
        country={country}
        language={language}
        data={data}
        countryList={fiterCountries}
      />
    );
  }

  if (data?.pageType === "countryState") {
    const state = states?.find(({ slug }) => urlParts.includes(slug)) || {};
    return (
      <CountryState
        country={country}
        data={data}
        countryList={fiterCountries}
        state={state}
      />
    );
  }

  if (data?.pageType === "countryProfession") {
    const profession =
      professions?.find(({ slug }) => urlParts.includes(slug)) || {};
    return (
      <CountryProfession
        country={country}
        data={data}
        profession={profession}
        countryList={fiterCountries}
      />
    );
  }

  if (data?.pageType === "countryEducation") {
    const education =
      educations?.find(({ slug }) => urlParts.includes(slug)) || {};
    return (
      <CountryEducation
        country={country}
        data={data}
        education={education}
        countryList={fiterCountries}
      />
    );
  }

  // valid page not found
  return notFound();
};

export default CountrywisePage;
