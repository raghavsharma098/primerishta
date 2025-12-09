import Image from "next/image";
import React from "react";
import authenticity from "@/images/authenticity.jpg";
import protect from "@/images/protect.jpg";
import publicplace from "@/images/publicplace.jpg";
import platform from "@/images/plateform.jpg";
import suspicious from "@/images/suspicious.jpg";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Safety Tips for Online Matchmaking - PrimeRishta",
  description:
    "Explore smart safety guidelines to make meaningful and secure connections on PrimeRishta. Stay informed and confident while finding your match.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/safety`,
  },
};

const Safety = () => {
  const tips = [
    {
      id: 1,
      title: "Check Profile Authenticity",
      description:
        "Look for verified badges & cross-check information before trusting anyone",
      image: authenticity,
    },
    {
      id: 2,
      title: "Protect Private Details",
      description:
        "Do not share your home address, workplace, financial, or any other important details early on.",
      image: protect,
    },
    {
      id: 3,
      title: "Meet in Public Places",
      description:
        "Always pick public venues for initial meetings to ensure safety.",
      image: publicplace,
    },
    {
      id: 4,
      title: "Use Platform Messaging First",
      description:
        "Communicate within the matrimony platform before switching to personal contact methods.",
      image: platform,
    },
    {
      id: 5,
      title: "Report Suspicious Behavior",
      description:
        "Immediately report fake profiles or unusual behavior to the matrimony site's support team.",
      image: suspicious,
    },
  ];
  return (
    <section className="flex flex-col gap-10 md:gap-16 items-center px-[var(--padding-mb)] md:px-20 py-10 md:py-16">
      <h1 className="text-2xl md:text-[32px] font-semibold text-primary-foreground text-center">
        5 Matrimony <span className="text-primary">Safety Tips</span>
      </h1>

      <div className="space-y-6">
        {tips.map(({ description, id, image, title }, index) => (
          <div
            key={id}
            className={`grid grid-cols-2 max-md:gap-x-4 items-center`}
          >
            {/* Image */}
            <div
              className={`relative ${index % 2 !== 0 ? "order-2" : "order-1"}`}
            >
              <Image
                src={image}
                alt={title}
                width={552}
                height={334}
                className="rounded-lg shadow-md object-cover"
              />
            </div>

            {/* Text */}
            <div
              className={`flex justify-center ${
                index % 2 !== 0 ? "order-1" : "order-2"
              }`}
            >
              <div className="max-w-[300px] ">
                <h2 className="text-xs md:text-xl font-semibold text-gray-900">
                  <span className="text-pink-600 mr-2">{id}</span>
                  {title}
                </h2>
                <p className="max-md:text-[10px] mt-3 text-gray-600">
                  {description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Safety;
