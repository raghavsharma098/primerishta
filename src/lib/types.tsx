export type navItem = {
  name: string;
  href: string;
  slug?: string;
  code?: string;
};

export interface IDynamicPage {
  slug: string;
  heading: string;
  content: string;
  pageType:
    | "country"
    | "religion"
    | "language"
    | "countryState"
    | "countryReligion"
    | "countryLanguage"
    | "countryProfession"
    | "countryEducation";
  seo: {
    title: string;
    description: string;
    keywords: string;
    canonicalUrl: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
    ogUrl: string;
  };
  personalizedSectionHeading?: string;
  exploreProfile: {
    stateTabLabel: string;
    heading: string;
  };
  aboutus: {
    title: string;
    contents: string;
  };
  faqs: [
    {
      _id: string;
      question: string;
      answer: "";
    }
  ];
}
