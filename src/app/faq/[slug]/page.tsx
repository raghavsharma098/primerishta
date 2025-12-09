import React from "react";
import DetailFAQs from "./DetailFAQPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs - Quick Answers for Using PrimeRishta",
  description:
    "Find clear answers to common questions about profiles, matchmaking features, and account settings on PrimeRishta.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/faq`,
  },
};

const page = () => {
  return <DetailFAQs />;
};

export default page;
