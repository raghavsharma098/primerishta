import React from "react";
import Help from "./HelpPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help & Support - PrimeRishta",
  description:
    "Need assistance? Browse our help resources or contact support to get quick solutions for account or matchmaking issues.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/help`,
  },
};

const page = () => {
  return <Help />;
};

export default page;
