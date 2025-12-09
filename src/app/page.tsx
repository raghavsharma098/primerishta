"use client";

import { Fragment, useMemo } from "react";
import Aboutus from "@/components/Aboutus";
import Awards from "@/components/Awards";
import Blogs, { BlogCard } from "@/components/blog/Blogs";
import ExploreProfileBy from "@/components/ExploreProfileBy";
import FAQs, { FaqType } from "@/components/FAQs";
import FindingPartner from "@/components/FindingPartner";
import HeroSection from "@/components/HeroSection";
import Matchmakers from "@/components/Matchmakers";
import Matrics from "@/components/Matrics";
import MembershipPlan from "@/components/MembershipPlan";
import PerfectlyMatchedSection from "@/components/PerfectlyMatchedSection";
import { TabContentType } from "@/components/ExploreProfileBy";

// Blog Images
import blogImage1 from "@/images/blog-image-1.png";
import blogImage2 from "@/images/blog-image-2.jpg";
import blogImage3 from "@/images/blog-image-3.jpg";
import blogImage4 from "@/images/blog-image-4.jpg";
import blogImage5 from "@/images/blog-image-5.jpg";
import { useCountries } from "@/hooks/useCountries";
import { useLanguages } from "@/hooks/useLanguages";
import { useReligions } from "@/hooks/useReligions";
import { generatePageUrl } from "@/lib/utils";
import { useRouter } from "next/navigation";

const blogs: BlogCard[] = [
  {
    id: 1,
    title: "How I Met My Soulmate on PrimeRishta ! – A Real Story",
    description:
      "Ever wondered what makes some couples look so happy even after years? It’s the small, consistent efforts—shared laughter.",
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
    title: "10 Things to look for in your future life partner",
    description: "10 Things to Look for in a Life Partner when you choose.",
    image: blogImage2.src,
    author: "Sourab Raj",
    date: "07 April 2025",
    category: {
      name: "Relationship Advice",
      bgColor: "#60ADB2",
    },
  },
  {
    id: 3,
    title: "An astrologer weighs in on how newly weds bond",
    description:
      "Pre-Wedding Jitters: How to Calm our Nerves especially befor.",
    image: blogImage3.src,
    author: "Sourab Raj",
    date: "07 April 2025",
    category: {
      name: "Mental Wellness",
      bgColor: "#EF4747C7",
    },
  },
  {
    id: 4,
    title: "",
    description:
      "Embrace self-love, confidence, and joy — and you’ll naturally.",
    image: blogImage4.src,
    author: "Sourab Raj",
    date: "07 April 2025",
    category: {
      name: "Mental Wellness",
      bgColor: "#EF4747C7",
    },
  },
  {
    id: 5,
    title: "",
    description:
      "An astrologer weighs in on how newly wed couples are blendin.",
    image: blogImage5.src,
    author: "Sourab Raj",
    date: "07 April 2025",
    category: {
      name: "Old Traditions",
      bgColor: "#69A27C",
    },
  },
];

const aboutContent = `Prime Rishta is a leading and trusted online matchmaking platform where tradition meets trust, connections build bonds, and love becomes forever. Our online matchmaking service brings together individuals seeking meaningful, long-lasting relationships based on cultures, traditions, values, and compatibility. Prime Rishta is founded with a  vision to redefine modern matchmaking & online matrimonial services with the ease of digital convenience. No matter where you are in the world, Prime Rishta is a home for individuals seeking online matchmaking services.

  Marriage is the auspicious knot tied between two souls forever. Looking to meet your soulmate? We are here with your perfect “Rishta” as our prime concern. Prime Rishta offers personalized matchmaking services with the help of our dedicated personal matchmakers. We always prioritize your preferences to provide the best private matrimony & matrimonial services. You can find the most ‘Prime’ Rishta for you hassle-free with our advanced search filters. Our online matrimony platform not only ensure safe and secure environment with genuine profile verifications but also you will have complete privacy control and dedicated support teams available for your help. Make the bonds that last forever, love that stays forever. We assure you of a safe, genuine, and prime journey when you choose Prime Rishta!`;

const faqlist: FaqType[] = [
  {
    _id: 1,
    question: "How can I register on Prime Rishta?",
    answer:
      "All you need to do is, fill out the required information in the Registration Form as accurately as possible and click on the 'Submit' button.",
  },
  {
    _id: 2,
    question: "Can I register on behalf of a relative or a friend?",
    answer:
      "Yes, you can! In the Registration Form, you can specify your relationship with the person on whose behalf you are registering.",
  },
  {
    _id: 3,
    question:
      "How long does it take to register and create a matrimonial Profile on Prime Rishta?",
    answer:
      "Registering and creating a matrimonial profile on Prime Rishta is simple and easy. In three easy steps, you can register and create your profile.",
  },
  {
    _id: 4,
    question: "What is a Profile ID? Is it important?",
    answer:
      "A Profile ID is automatically generated by Prime Rishta and uniquely identifies your Profile on Primerishta.com. Every member of Primerishta.com has a unique Profile ID. Other members can also search for your profile using the Profile ID search feature.",
  },
  {
    _id: 5,
    question:
      "Are there any specific DOs and DON'Ts while creating a matchmaking Profile on Prime Rishta?",
    answer: `Do not use your matchmaking profile to display your contact details. Do not make commercial use of it and do not include content that is vulgar, pornographic, or racist. See our terms of use/service agreement for more details of what type of content is prohibited on Prime Rishta.
      Be as detailed as possible while creating your Profile. After your Profile is activated, be sure to fill in the Partner Profile and to upload a photograph. The more information you add, the more your chances of finding a partner.
      `,
  },
  {
    _id: 6,
    question: "Why should I set my Partner Preferences?",
    answer:
      "Setting your Partner Preferences tells us more about the kind of match you are looking for and helps Prime Rishta suggest better matching Profiles for you. Also, your Preferences help other members decide whether you be interested if they were to contact you.",
  },
];

export default function Home() {
  const router = useRouter();

  const { data: countries = [] } = useCountries();
  const { data: languages = [] } = useLanguages();
  const { data: religions = [] } = useReligions();
  const tabsContent: TabContentType[] = useMemo(
    () =>
      [
        {
          tabName: "country",
          tabLabel: "Country",
          showSearchBox: true,
          onSelect: (e) =>
            router.push(
              generatePageUrl({
                type: "country",
                country: e,
              })
            ),
          title: "Popular Country",
          popularOptions: countries.map((item) => ({
            ...item,
            href: generatePageUrl({
              type: "country",
              country: item.slug,
            }),
          })),
          searchOptions: countries.map(({ name, slug }) => ({
            label: name,
            value: slug,
          })),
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
      ] as TabContentType[],
    [countries, languages, religions, router]
  );

  return (
    <Fragment>
      <HeroSection />
      <Matrics />
      <Matchmakers />
      <FindingPartner />
      <ExploreProfileBy
        defaultTab="country"
        heading="Explore Matrimonial Profiles By"
        tabsContent={tabsContent}
      />
      <PerfectlyMatchedSection />
      <MembershipPlan />
      <Blogs
        blogs={blogs}
        title="Our Blogs - Together Talks"
        variant="compact"
      />
      <FAQs faqs={faqlist} className="items-center" />
      <Awards />
      <Aboutus contents={aboutContent} />
    </Fragment>
  );
}
