import React from "react";
import Membership from "./ClientPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PrimeRishta Membership Plans - Connect Better",
  description:
    "Discover flexible membership options designed to help you connect faster with verified profiles and get more from your matchmaking journey.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/membership`,
  },
};

const page = () => {
  return <Membership />;
};

export default page;
