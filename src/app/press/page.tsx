import UnderMaintenance from "@/components/UnderMaintenance";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "PrimeRishta News & Media Coverage",
  description:
    "Explore recent media mentions, updates, and announcements featuring PrimeRishta.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/press`,
  },
};

const PressMedia = () => {
  return (
    <section>
      <UnderMaintenance />
    </section>
  );
};

export default PressMedia;
