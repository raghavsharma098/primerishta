import { Metadata } from "next";
import FAQDetail from "./FAQPage";

export const metadata: Metadata = {
  title: "FAQs - Quick Answers for Using PrimeRishta",
  description:
    "Find clear answers to common questions about profiles, matchmaking features, and account settings on PrimeRishta.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/faq`,
  },
};

const page = () => {
  return <FAQDetail />;
};

export default page;
