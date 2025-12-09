import React from "react";
import Aboutus from "./AboutPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About PrimeRishta - Trusted Matchmaking Platform",
  description:
    "Get to know PrimeRishta - our mission, vision, and passion for helping people build meaningful relationships.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/about-us`,
  },
};

const page = () => {
  return <Aboutus />;
};

export default page;
