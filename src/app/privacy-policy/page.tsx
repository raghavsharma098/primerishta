import React from "react";
import PrivacyPage from "./PrivaryPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - PrimeRishta",
  description:
    "Learn how PrimeRishta protects your personal information and ensures a safe matchmaking environment.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/privacy-policy`,
  },
};

const page = () => {
  return <PrivacyPage />;
};

export default page;
