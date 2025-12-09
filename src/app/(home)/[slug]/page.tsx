import React from "react";
import CountrywisePage from "./DynamicPage";
import { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // read route params
  const { slug } = await params;

  // fetch data
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/pagecontent?slug=${slug}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    return {
      title: "Page Not Found",
      description: "Invalid page",
    };
  }

  const data = await res.json();

  const {
    canonicalUrl,
    description,
    keywords,
    ogDescription,
    ogImage,
    ogTitle,
    ogUrl,
    title,
  } = data.data.seo || {};

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: ogTitle || title,
      description: ogDescription || description,
      url: ogUrl || canonicalUrl,
      images: ogImage
        ? [
            {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: ogTitle || title,
            },
          ]
        : [],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle || title,
      description: ogDescription || description,
      images: ogImage ? [ogImage] : [],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

const page = () => {
  return <CountrywisePage />;
};

export default page;
