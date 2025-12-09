"use client";
import Link from "next/link";
import React from "react";

import Image from "next/image";
import playstore from "@/images/playstore.png";
import appStore from "@/images/app-store.png";
import facebook from "@/images/facebook-logo.png";
import instagram from "@/images/instagram.png";
import { Copyright } from "lucide-react";
import useMedia from "use-media";

const FooterBlog = () => {
  const isMobile = useMedia({ maxWidth: 767 });
  return (
    <>
      <div className="bg-[#364B5F] flex flex-col md:flex-row md:justify-between items-start gap-12 md:gap-20 px-9 md:px-21 py-6 pt-12">
        <div className="w-full flex flex-col md:flex-row md:justify-between items-center gap-8">
          <Link
            className="relative w-full aspect-[202/75] max-w-[202px] max-h-[74px] "
            href="/"
          >
            <div className="">
              <Image
                src="/pr_logo.png"
                alt="PrimeRishta Logo"
                fill
                priority
                className="object-cover invert brightness-0 w-full"
              />
            </div>
          </Link>
          <div className="text-white text-base max-w-[550px] max-sm:text-center">
            <h3 className="font-semibold text-[#FFFFFF80] tracking-wide">
              About Us
            </h3>
            <div className="flex flex-col gap-5 mt-5 tracking-wide">
              Newspaper is your news, entertainment, music fashion website. We
              provide you with the latest breaking news and videos straight from
              the entertainment industry.
              <span className="font-bold">
                Contact us: contact@yoursite.com
              </span>
            </div>
          </div>
        </div>
        <div className="w-full md:w-2/5 flex justify-between">
          <div className="md:ml-12">
            <h3 className="text-base font-semibold text-[#FFFFFF80] tracking-wide">
              Follow us
            </h3>
            <div className="flex gap-5 mt-5">
              <Link
                href="https://www.facebook.com/people/Prime-Rishta/61562819532906/?is_tour_completed"
                target="_blank"
                className="cursor-pointer"
              >
                <Image src={facebook} alt="Facebook" width={34} height={34} />
              </Link>
              <Link
                href="https://www.instagram.com/primerishta/"
                target="_blank"
                className="cursor-pointer"
              >
                <Image src={instagram} alt="Instagram" width={34} height={34} />
              </Link>
            </div>
          </div>
          <div className="">
            <h3 className="text-base text-[#FFFFFF80] font-semibold tracking-wide">
              Available at
            </h3>
            <div className="flex gap-5 mt-5">
              <Image src={playstore} alt="PlayStore" width={34} height={34} />
              <Image src={appStore} alt="AppStore" width={34} height={34} />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#F1F1F1] flex gap-2.5 items-center px-[var(--padding-mb)] md:px-21 py-[15px]">
        <Copyright size={isMobile ? 15 : 23} className="text-[#5F5F5F]" />
        <span className="text-[9px] md:text-xs font-medium text-[#4A4A4A] mt-2">
          Copyrights 2025 RISHTAPRIME PRIVATE LIMITED All Rights Reserved
        </span>
      </div>
    </>
  );
};

export default FooterBlog;
