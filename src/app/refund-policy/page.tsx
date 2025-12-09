import React from "react";
import RefundCancellationPolicy from "./RefundPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy - PrimeRishta",
  description:
    "Understand how PrimeRishta processes refunds for eligible requests related to subscription purchases.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/refund-policy`,
  },
};

const page = () => {
  return <RefundCancellationPolicy />;
};

export default page;
