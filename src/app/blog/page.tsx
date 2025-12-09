import Blogs, { BlogCard } from "@/components/blog/Blogs";
// Blog Images
import blogImage1 from "@/images/blog/blog-image-6.jpg";
import blogImage2 from "@/images/blog/blog-image-7.jpg";
import blogImage3 from "@/images/blog/blog-image-8.jpg";
import blogImage4 from "@/images/blog/blog-image-9.jpg";
import blogImage5 from "@/images/blog/blog-image-10.jpg";
import blogImage6 from "@/images/blog/blog-image-11.jpg";
import blogImage7 from "@/images/blog/blog-image-12.jpg";
import blogImage8 from "@/images/blog/blog-image-13.jpg";
import blogImage9 from "@/images/blog/blog-image-14.jpg";
import blogImage10 from "@/images/blog/blog-image-15.jpg";
import Image from "next/image";
import { MoveUpRight } from "lucide-react";
import UnderMaintenance from "@/components/UnderMaintenance";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Matchmaking Tips & Relationship Guides - PrimeRishta Blog",
  description:
    "Read articles about matchmaking, relationship tips, cultural wedding traditions, and success stories from PrimeRishta.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/blog`,
  },
};

const blogs: BlogCard[] = [
  {
    id: 1,
    title: "How I Met My Soulmate on PrimeRishta ! – A Real Story",
    description:
      "Ever wondered what makes some couples look so happy even after years? It’s the small, consistent efforts—shared laughter.",
    image: blogImage1.src,
    author: "Rakesh & Rohini",
    date: "07 April 2025",
    category: {
      name: "Relationship Advice",
      bgColor: "#60ADB2",
    },
  },
  {
    id: 2,
    title: "10 Things to Look for in a Life Partner when you choose.",
    description: "10 Things to Look for in a Life Partner when you choose.",
    image: blogImage2.src,
    author: "Sourab Raj",
    date: "07 April 2025",
    category: {
      name: "Relationship Advice",
      bgColor: "#60ADB2",
    },
  },
  {
    id: 3,
    title: "10 Things to Look for in a Life Partner when you choose.",
    description:
      "Pre-Wedding Jitters: How to Calm our Nerves especially befor.",
    image: blogImage3.src,
    author: "Sourab Raj",
    date: "07 April 2025",
    category: {
      name: "Mental Wellness",
      bgColor: "#F96B46",
    },
  },
  {
    id: 4,
    title: "10 Things to Look for in a Life Partner when you choose.",
    description:
      "Embrace self-love, confidence, and joy — and you’ll naturally.",
    image: blogImage4.src,
    author: "Sourab Raj",
    date: "07 April 2025",
    category: {
      name: "Mental Wellness",
      bgColor: "#E56464",
    },
  },
  {
    id: 5,
    title: "10 Things to Look for in a Life Partner when you choose.",
    description:
      "An astrologer weighs in on how newly wed couples are blendin.",
    image: blogImage5.src,
    author: "Sourab Raj",
    date: "07 April 2025",
    category: {
      name: "Old Traditions",
      bgColor: "#69A27C",
    },
  },
];

const Blog = () => {
  // temporary block, check header and footer
  return <UnderMaintenance />;

  return (
    <section>
      <Blogs
        blogs={blogs}
        variant="compact"
        showButton={false}
        className="py-4"
      />

      {/* All blogs */}
      <div className="px-[var(--padding-mb)] md:px-20 py-20 flex flex-col">
        <h2 className="md:text-[32px] font-semibold">All Blog Posts</h2>
        <div className="grid grid-cols-3 gap-6 mt-5">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
            <div key={item} className="flex flex-col gap-4 ">
              <div className="relative aspect-[355/204]  overflow-hidden rounded-md">
                <Image src={blogImage6} alt="" fill className="object-cover" />
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between gap-1 pr-1">
                  <p className="text-base font-medium text-[#434343]">
                    Aman Gupta • 05 Sept 2024
                  </p>
                  <MoveUpRight
                    size={16}
                    onClick={() => {}}
                    className="h-6 w-6 rounded-full bg-[#2D477C] text-white p-1.5 cursor-pointer"
                  />
                </div>
                <h2 className="text-2xl font-medium line-clamp-2">
                  How I Met My Soulmate on PrimeRishta ! – A Real Story
                </h2>
                <p className="text-[#434343] line-clamp-2">
                  Ever wondered what makes some couples look so happy even after
                  years? It’s the small, consistent efforts—shared laughter.
                </p>
                <div className="flex gap-3">
                  <p className="font-medium px-5 py-px pt-2 text-white bg-[#60ADB2] rounded-2xl w-max">
                    USA
                  </p>
                  <p className="font-medium px-5 py-px pt-2 text-white bg-[#E76565] rounded-2xl w-max">
                    Traditions
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="py-8 flex flex-col gap-3 bg-[#FDF3F1]">
        <h2 className="font-semibold text-center">
          Follow Us On Instagram{" "}
          <span className="text-primary">@Primerishta</span>
        </h2>
        <div className="grid grid-cols-4 mt-3">
          {[blogImage7, blogImage8, blogImage9, blogImage10].map(
            (img, index) => (
              <div key={index}>
                <div className="relative aspect-[344/274]  overflow-hidden">
                  <Image src={img} alt="" fill className="object-cover" />
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Blog;
