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
import { IDynamicPage } from "@/lib/types";
import { useCountries } from "@/hooks/useCountries";
import { TLanguage, useLanguages } from "@/hooks/useLanguages";
import { useReligions } from "@/hooks/useReligions";
import { generatePageUrl } from "@/lib/utils";
import BrideGroomProfile from "@/components/BrideGroomProfile";
import { languageBannerImages } from "@/data/bannerImageData";
import Radio from "@/components/Radio";

const LanguagePage = ({
  content,
  language,
}: {
  content: IDynamicPage;
  language: Partial<TLanguage>;
}) => {
  const { data: countries = [] } = useCountries();
  const { data: languages = [] } = useLanguages();
  const { data: religions = [] } = useReligions();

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

  const tabsContent: TabContentType[] = [
    {
      tabName: "country",
      tabLabel: "Country",
      showSearchBox: true,
      onSelect: (e) => e,
      title: "Popular Country",
      popularOptions: countries.map((item) => ({
        ...item,
        href: generatePageUrl({
          type: "country",
          country: item.slug,
        }),
      })),
      searchOptions: [],
      searchPlaceholder: "Search Country...",
    },
    {
      tabName: "religion",
      tabLabel: "Religion",
      showSearchBox: false,
      onSelect: (e) => e,
      title: "Popular Religion",
      popularOptions: religions.map((item) => ({
        ...item,
        href: generatePageUrl({
          type: "religion",
          religion: item.slug,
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
          type: "language",
          language: items.slug,
        }),
      })),
      searchOptions: [],
      searchPlaceholder: "Search Language...",
    },
  ];

  const bannerImage = languageBannerImages.find(
    (item) => item.language === language.slug
  );

  return (
    <Fragment>
      <HeroSection
        heading={content.heading}
        subtitle={content.content}
        bannerImage={bannerImage?.image || undefined}
      />
      <Radio />
      <MatchmakersUs heading={content.personalizedSectionHeading} />
      <ExploreProfileBy
        defaultTab="language"
        heading={content.exploreProfile.heading}
        tabsContent={tabsContent}
      />
      <BrideGroomProfile filter={{ language: language._id }} />
      <PerfectlyMatchedSection className="py-11" />
      <Blogs
        blogs={blogs}
        title="Our Blogs"
        variant="full"
        className="bg-[#FFEFE9] py-14"
      />
      <FAQs faqs={content.faqs} className="max-md:items-center" />

      <Awards />
      <Aboutus showButton={false} {...content.aboutus} />
    </Fragment>
  );
};

export default LanguagePage;
