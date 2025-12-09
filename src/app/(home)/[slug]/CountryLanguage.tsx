"use client";
import React, { Fragment } from "react";
import HeroSection from "@/components/language/HeroSection";
import MatchmakersUs from "@/components/country/MatchmakersUs";
import ExploreProfileBy, {
  TabContentType,
} from "@/components/ExploreProfileBy";

import PerfectlyMatchedSection from "@/components/PerfectlyMatchedSection";
import FAQs from "@/components/FAQs";

import Awards from "@/components/Awards";
import Aboutus from "@/components/Aboutus";
import Blogs, { BlogCard } from "@/components/blog/Blogs";

import blogImage1 from "@/images/blog-image-1.png";
import blogImage5 from "@/images/blog-image-5.jpg";
import blogImage3 from "@/images/blog-image-3.jpg";
import blogImage4 from "@/images/blog-image-4.jpg";
import { TCountry } from "@/hooks/useCountries";
import { IDynamicPage, navItem } from "@/lib/types";
import { TLanguage, useLanguages } from "@/hooks/useLanguages";
import { useStates } from "@/hooks/useStates";
import { useReligions } from "@/hooks/useReligions";
import { useProfessions } from "@/hooks/useProfessions";
import { useEducations } from "@/hooks/useEducations";
import { generatePageUrl } from "@/lib/utils";
import BrideGroomProfile from "@/components/BrideGroomProfile";
import { languageBannerImages } from "@/data/bannerImageData";
import Radio from "@/components/Radio";

const LanguagePage = ({
  country,
  countryList,
  language,
  data,
}: {
  country: TCountry;
  countryList: navItem[];
  language: Partial<TLanguage>;
  data: IDynamicPage;
}) => {
  const { data: states = [] } = useStates({ country: country._id });
  const { data: languages = [] } = useLanguages();
  const { data: religions = [] } = useReligions();
  const { data: professions = [] } = useProfessions();
  const { data: educations = [] } = useEducations();

  const blogs: BlogCard[] = [
    {
      id: 1,
      title: "10 Things to Look for in a Life Partner beforehand",
      description:
        "Finding the right life partner goes beyond shared hobbies and good looks. Here are ten qualities you should va...",
      image: blogImage1.src,
      author: "Rakesh & Rohini",
      date: "07 April 2025",
      category: {
        name: "Relationship Advice",
        bgColor: "#60ADB2",
      },
    },
    {
      id: 2,
      title: "Pre-Wedding Jitters: How to Calm Your Nerves",
      description:
        " It’s normal to feel nervous before the big day. Here’s how you can manage your emotions and stay grounded...",
      image: blogImage3.src,
      author: "Sourab Raj",
      date: "05 March 2025",
      category: {
        name: "Mental Wellness",
        bgColor: "#EF4747C7",
      },
    },
    {
      id: 3,
      title: "Astrology and Matchmaking Still Relevant in 2025?",
      description:
        "An astrologer weighs in on how modern couples are blending technology with tradition and bring a new perspectiv...",
      image: blogImage5.src,
      author: "Maheshwari Raj",
      date: "23 February 2025",
      category: {
        name: "Old Traditions ",
        bgColor: "#69A27C",
      },
    },
    {
      id: 4,
      title: "Falling in Love with Yourself First Before All",
      description:
        "The journey to finding a life partner begins with the relationship you have with yourself. Embrace self-love, co...",
      image: blogImage4.src,
      author: "Maheshwari Raj",
      date: "19 December 2022",
      category: {
        name: "Mental Wellness",
        bgColor: "#EF4747C7",
      },
    },
  ];

  const stateTabLabel = data.exploreProfile.stateTabLabel || "State";

  const tabsContent: TabContentType[] = [
    {
      tabName: "state",
      tabLabel: stateTabLabel,
      showSearchBox: true,
      onSelect: (e) => e,
      title: `Popular ${stateTabLabel}`,
      searchOptions: states.map(({ name, slug }) => ({
        label: name,
        value: slug || "",
      })),
      searchPlaceholder: `Search any ${stateTabLabel}`,
      popularOptions: states
        .filter(({ isPopular }) => isPopular)
        .map((items) => ({
          ...items,
          href: generatePageUrl({
            type: "countryState",
            country: country.slug,
            state: items.slug,
          }),
        })),
    },
    {
      tabName: "religion",
      tabLabel: "Religion",
      showSearchBox: false,
      onSelect: (e) => e,
      title: "Popular Religion",
      popularOptions: religions.map((items) => ({
        ...items,
        href: generatePageUrl({
          type: "countryReligion",
          country: country.slug,
          religion: items.slug,
        }),
      })),
      searchOptions: [],
      searchPlaceholder: "Search Religion...",
    },
    {
      tabName: "language",
      tabLabel: "Language",
      showSearchBox: false,
      onSelect: (e) => e,
      title: "Popular Language",
      popularOptions: languages.map((items) => ({
        ...items,
        href: generatePageUrl({
          type: "countryLanguage",
          country: country.slug,
          language: items.slug,
        }),
      })),
      searchOptions: [],
      searchPlaceholder: "Search Language...",
    },
    {
      tabName: "profession",
      tabLabel: "Profession",
      showSearchBox: false,
      onSelect: (e) => e,
      title: "Popular Profession",
      searchOptions: [],
      searchPlaceholder: "Search Profession...",
      popularOptions: professions.map((items) => ({
        ...items,
        href: generatePageUrl({
          type: "countryProfession",
          country: country.slug,
          profession: items.slug,
        }),
      })),
    },
    {
      tabName: "education",
      tabLabel: "Education",
      onSelect: (e) => e,
      title: "Popular Education",
      popularOptions: educations.map((items) => ({
        ...items,
        href: generatePageUrl({
          type: "countryEducation",
          country: country.slug,
          education: items.slug,
        }),
      })),
      showSearchBox: false,
      searchOptions: [],
      searchPlaceholder: "Search Education...",
    },
  ];

  const bannerImage = languageBannerImages.find(
    (item) => item.language === language.slug
  );

  return (
    <Fragment>
      <HeroSection
        heading={data.heading}
        subtitle={data.content}
        bannerImage={bannerImage?.image || undefined}
      />
      <Radio country={country._id} />
      <MatchmakersUs heading={data.personalizedSectionHeading} />
      <ExploreProfileBy
        defaultTab="language"
        heading={data.exploreProfile.heading}
        tabsContent={tabsContent}
        showOthers={true}
        otherOptions={countryList}
        otherTitle="Other Countries"
      />
      <BrideGroomProfile
        filter={{ country: country._id, language: language._id }}
      />
      <PerfectlyMatchedSection className="py-11" />
      <Blogs
        blogs={blogs}
        title="Our Blogs"
        variant="full"
        className="bg-[#FFEFE9] py-14"
      />
      <FAQs faqs={data.faqs} className="max-md:items-center" />

      <Awards />
      <Aboutus showButton={false} {...data.aboutus} />
    </Fragment>
  );
};

export default LanguagePage;
