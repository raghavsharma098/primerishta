import { Avatar, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import React from "react";
import bannerImage from "@/images/blog/banner.jpg";
import { Separator } from "@/components/ui/separator";
import facebook from "@/images/facebook-logo.png";
import instagram from "@/images/instagram.png";
import Link from "next/link";
import UnderMaintenance from "@/components/UnderMaintenance";

const BlogDetail = () => {
  // temporary block, check header and footer
  return <UnderMaintenance />;

  return (
    <section className="px-[var(--padding-mb)] md:px-20 py-8 flex flex-col gap-8">
      <div>
        <div>Back</div>
        <div className="max-w-[780px] ">
          <h2 className="md:text-[56px] font-semibold text-center">
            The Role of Indian Matrimonial Sites in the USA :Connecting Indian
            Hearts
          </h2>
          <div className="flex items-center justify-center gap-4 text-sm font-semibold text-[#2D477C] border border-red-500">
            <span className="mt-1">7th April 2024</span>
            <span className="h-4 w-px bg-[#C4C4C4]"></span>
            <div className="flex items-center gap-2 text-black">
              <Avatar className="h-11 w-11">
                <AvatarImage
                  src="https://github.com/shadcn.png"
                  alt="@shadcn"
                />
              </Avatar>
              <span className="mt-1">Namrata Kaur</span>
            </div>
            <span className="h-4 w-px bg-[#C4C4C4]"></span>
            <span className="text-xs text-[#434343] font-normal mt-1">
              06 min read
            </span>
          </div>
        </div>
      </div>
      <div className="relative w-full h-auto aspect-[1120/409] overflow-hidden rounded-lg mt-11">
        <Image
          src={bannerImage}
          alt=""
          layout="fill"
          objectFit="cover"
          className="object-cover object-center h-full w-full"
        />
      </div>
      <div className="flex gap-16">
        {/* right section */}
        <div className="text-[#2D477C] px-3 py-4 max-w-[215px] bg-[#FDF3F1] rounded-md space-y-4">
          <p className="font-light text-xl">Contents</p>
          <p className="font-semibold text-base">Understanding the Need</p>
          <p className="text-base">
            Evolution of Indian Matrimonial Sites in the USA
          </p>
          <p className="text-base">
            Key Features of Indian Matrimonial Sites for USA Indians
          </p>
          <p className="text-base">The Bottom Line</p>
          <Separator />
          <p className="text-sm font-medium">SHARE</p>
          <div className="flex gap-5">
            <Link
              href="#"
              target="_blank"
              className="cursor-pointer p-2 bg-white rounded-full"
            >
              <Image src={facebook} alt="Facebook" width={24} height={24} />
            </Link>
            <Link
              href="#"
              target="_blank"
              className="cursor-pointer p-2 bg-white rounded-full"
            >
              <Image src={instagram} alt="Instagram" width={24} height={24} />
            </Link>
            <Link
              href="#"
              target="_blank"
              className="cursor-pointer p-2 bg-white rounded-full"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.0006 25.6663C20.444 25.6663 25.6673 20.443 25.6673 13.9997C25.6673 7.55635 20.444 2.33301 14.0006 2.33301C7.55733 2.33301 2.33398 7.55635 2.33398 13.9997C2.33398 20.443 7.55733 25.6663 14.0006 25.6663Z"
                  fill="#0077B5"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M10.9512 8.33228C10.9512 9.05858 10.3982 9.64635 9.53345 9.64635C8.70231 9.64635 8.14925 9.05858 8.1664 8.33228C8.14925 7.57068 8.70225 7 9.55001 7C10.3982 7 10.9347 7.57068 10.9512 8.33228ZM8.23594 19.1445V10.6845H10.8651V19.1439L8.23594 19.1445Z"
                  fill="white"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12.9738 13.3847C12.9738 12.3295 12.9391 11.4299 12.9043 10.686H15.188L15.3094 11.8449H15.3614C15.7074 11.3085 16.5722 10.4961 17.9735 10.4961C19.7031 10.4961 21.0006 11.638 21.0006 14.1281V19.1459H18.3714V14.4576C18.3714 13.3671 17.9911 12.6236 17.0397 12.6236C16.3128 12.6236 15.8806 13.1253 15.7079 13.6093C15.6384 13.7827 15.6041 14.0244 15.6041 14.2672V19.1459H12.9749V13.3847H12.9738Z"
                  fill="white"
                />
              </svg>
            </Link>
          </div>
        </div>
        {/* left section */}
        <div className="space-y-4">
          <p className="text-xl font-light">
            The USA has a strong Indian community. Indian Americans are
            balancing modern life with traditional traditions, especially in
            terms of marriage. Let’s be honest, finding someone who just gets
            your background isn’t easy when you are halfway across the world
            from home. Dating apps might offer options, but they rarely offer
            any cultural understanding.
          </p>
          <p className="text-xl font-light">
            That is where you can trust top Indian USA matrimonial sites come
            in. Platforms like Prime Rishta are helping Indian singles in the
            USA connect with people who share their values, language, and vibe.
          </p>
          <h2 className="text-[#2D477C] text-[32px] font-semibold">
            Understanding the Need
          </h2>
          <p className="text-xl font-light">
            Everyone is not looking for a swipe-right situation. Some Indian
            people want something real. They look for a long-lasting
            relationship that feels like home, even if we’re living miles away
            from it.
          </p>
          <h3 className="text-[#2D477C] text-2xl font-medium">
            Challenges Faced by Indians in the USA
          </h3>
          <ul className="list-decimal pl-6 space-y-2  text-xl font-light">
            <li>
              Dating apps feel... off: All mainstream dating apps promise to
              share “family values.” But if you are looking for something more
              grounded, they are not always helpful.
            </li>
            <li>
              Keeping culture alive gets tricky: You always want someone who
              understands Indian traditions and festivals. In a new country,
              that narrows the field for big time.
            </li>
            <li>
              Family still has a say: Yes, parents are still part of the
              picture. Whether they’re low-key involved or full-on matchmakers,
              they want to know your partner ticks the right boxes. Matrimonial
              sites make this easier (and less awkward).
            </li>
          </ul>
          <h3 className="text-[#2D477C] text-2xl font-medium">
            Desire for Community-Oriented Matches
          </h3>
          <ul className="list-decimal pl-6 space-y-2  text-xl font-light">
            <li>
              It’s about shared values: It’s just easier when someone gets the
              small stuff, like why you’d rather do a temple visit on a Sunday
              than brunch.
            </li>
            <li>
              Language still matters: Partners speaking the same language
              (Hindi, Telugu, or Gujarati) bring a strong sense of comfort that
              is really hard to fake.
            </li>
            <li>
              Religion’s a big deal for some: Whether you&apos;re spiritual or
              strictly religious, having someone on the same page matters for
              many people (and their parents).
            </li>
          </ul>

          <h2 className="text-[#2D477C] text-[32px] font-semibold">
            Evolution of Indian Matrimonial Sites in the USA
          </h2>
          <p className="text-xl font-light">
            The game has totally changed. What used to be done over landline
            calls and “auntie networks” is now happening online, and it’s
            honestly so much more convenient.
          </p>
          <ul className="list-decimal pl-6 space-y-2  text-xl font-light">
            <li>
              From family gossip to algorithms: Remember when relatives were the
              original matchmakers? Now, sites do the heavy lifting. No awkward
              introductions needed.
            </li>
            <li>
              Community-based sites build trust: Matrimonial platforms for
              Indians abroad understand the vibe. They aren’t trying to be
              trendy—they’re trying to be helpful.
            </li>
            <li>
              Filters make life easier: Looking for a Punjabi vegetarian living
              in California who works in tech? There’s a filter for that.
            </li>
            <li>
              Special features for NRIs: Matrimony sites like Prime Rishta know
              you’re in the US. So, they adjust time zones, preferences, and
              even support that it&apos;s more local.
            </li>
          </ul>

          <h2 className="text-[#2D477C] text-[32px] font-semibold">
            Key Features of Indian Matrimonial Sites for USA Indians
          </h2>
          <ul className="list-none pl-2 space-y-2  text-2xl font-medium text-[#2D477C]">
            <li>1. Personalized Matchmaking Services</li>
          </ul>
          <p className="text-xl font-light">
            Some platforms offer actual human matchmakers. It’s like having a
            personal shopper, for love.
          </p>

          <ul className="list-none pl-2 space-y-2  text-2xl font-medium text-[#2D477C]">
            <li>2. Secure And Verified Profiles</li>
          </ul>
          <p className="text-xl font-light">
            Fake profiles? Not here. Verified IDs, photos, and sometimes even
            background checks help keep things legit.
          </p>

          <ul className="list-none pl-2 space-y-2  text-2xl font-medium text-[#2D477C]">
            <li>3. Cultural And Regional Filters</li>
          </ul>
          <p className="text-xl font-light">
            Want someone from your region? Religion? Caste? It’s all
            filterable—because compatibility is more than just chemistry.
          </p>

          <ul className="list-none pl-2 space-y-2  text-2xl font-medium text-[#2D477C]">
            <li>4. Cultural And Regional Filters</li>
          </ul>
          <p className="text-xl font-light">
            Talk, video call, share preferences—get to know them before anyone
            plans a wedding date. No pressure.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BlogDetail;
