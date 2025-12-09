import React from "react";
import SuccessStory from "./StoryPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Success Stories - Real Matches from PrimeRishta",
  description:
    "Be inspired by real couples who found love and companionship through PrimeRishta matchmaking.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/stories`,
  },
};

const page = () => {
  return <SuccessStory />;
};

export default page;
