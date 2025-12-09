"use client";
import Link from "next/link";
import React, { Fragment } from "react";
import { Phone, Mail, UserRound, Copyright } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import Image from "next/image";
import playstore from "@/images/playstore.png";
import appStore from "@/images/app-store.png";
import facebook from "@/images/facebook-logo.png";
import instagram from "@/images/instagram.png";
import useMedia from "use-media";
// import FooterBlog from "./FooterBlog";
// import { usePathname } from "next/navigation";

const Footer = () => {
  const isMobile = useMedia({ maxWidth: 767 });
  const data = [
    {
      id: 1,
      order: 1,
      heading: "Company",
      items: [
        {
          id: 1,
          label: "About Prime Rishta",
          href: "/about-us",
          icon: "",
        },
        {
          id: 2,
          label: "Contact Us",
          href: "/help",
          icon: "",
        },
        {
          id: 3,
          label: "Careers",
          href: "/about-us#career",
          icon: "",
        },
        {
          id: 4,
          label: "Success Stories",
          href: "/stories",
          icon: "",
        },
        {
          id: 5,
          label: "Blogs",
          href: "/blog",
          icon: "",
        },
        {
          id: 6,
          label: "Press & Media",
          href: "/press",
          icon: "",
        },
      ],
    },
    {
      id: 2,
      order: 4,
      heading: "Help & Support",
      className: "border border-red-500",
      items: [
        {
          id: 1,
          label: "Help center",
          href: "/help",
          icon: "",
        },
        {
          id: 2,
          label: "FAQs",
          href: "/faq",
          icon: "",
        },
        {
          id: 3,
          label: "Safety & Privacy Tips",
          href: "/safety",
          icon: "",
        },
        {
          id: 4,
          label: "Terms & Conditions",
          href: "/service-agreement",
          icon: "",
        },
        {
          id: 5,
          label: "Privacy Policy",
          href: "/privacy-policy",
          icon: "",
        },
        {
          id: 6,
          label: "Refund & Cancellation Policy",
          href: "/refund-policy",
          icon: "",
        },
        {
          id: 7,
          label: "Report Abuse",
          href: "/help?p=abuse",
          icon: "",
        },
      ],
    },
    {
      id: 3,
      order: 3,
      heading: "Browse Matches",

      items: [
        {
          id: 1,
          label: "By Religion",
          href: "/#explore-profile",
          icon: "",
        },
        {
          id: 2,
          label: "By Community",
          href: "/#explore-profile",
          icon: "",
        },
        {
          id: 3,
          label: "By Country",
          href: "/#explore-profile",
          icon: "",
        },
      ],
    },
    {
      id: 4,
      order: 2,
      heading: "Contact Us",
      className: "",
      items: [
        {
          id: 1,
          label: "+1 2137727192",
          href: "#",
          icon: <Phone size={16} />,
        },
        {
          id: 2,
          label: "info@primerishta.com",
          href: "#",
          icon: <Mail size={16} />,
        },
        {
          id: 3,
          label: (
            <>
              Customer Support Hours: <br /> 11:00 AM – 8:00 PM (Mon to Fri)
            </>
          ),
          href: "#",
          icon: <UserRound size={16} />,
        },
      ],
    },
  ];

  // const pathname = usePathname();
  // const isBlogPage = pathname.startsWith("/blog");

  // if (isBlogPage) {
  //   return <FooterBlog />;
  // }

  return (
    <div className="">
      {isMobile ? (
        <Fragment>
          <div className="bg-[#405972] flex flex-col gap-6 px-[var(--padding-mb)] py-5.5">
            <h3 className="text-xl font-semibold text-white">Newsletter -</h3>
            <h4 className="text-xs text-[#C1C1C1] font-normal">
              Stay connected with us for relationship tips, real stories &
              updates!
            </h4>
            <div className="relative w-full h-11">
              <Input
                type="email"
                placeholder="Enter Your Email"
                className="w-full h-full bg-[#3e5467] text-white text-[15px] font-normal placeholder:text-white border border-white/20 rounded-lg pr-10 focus:outline-none focus:ring-0 focus-visible:ring-0 py-2 pt-3 px-4"
              />
              <div className="absolute inset-y-0 right-3 text-white flex items-center pointer-events-none">
                <Mail size={20} />
              </div>
            </div>
            <Button
              variant="outline"
              className="text-[15px] font-semibold text-[#364B5F] py-2 pt-3 h-full w-full max-w-[173px] text-center rounded-lg cursor-pointer"
            >
              Subscribe
            </Button>

            <div className="flex justify-between py-6">
              <div className="">
                <h3 className="text-base font-semibold text-white">Company</h3>
                <div className="flex flex-col gap-4 mt-4">
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link href={"/about-us"} className="text-xs font-medium">
                      About Prime Rishta
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link href={"/stories"} className="text-xs font-medium">
                      Success stories
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link href={"blog"} className="text-xs font-medium">
                      Blogs
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link href={"/help"} className="text-xs font-medium">
                      Contact Us
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link href={"/press"} className="text-xs font-medium">
                      Press & Media
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link
                      href={"/about-us#career"}
                      className="text-xs font-medium"
                    >
                      Careers
                    </Link>
                  </div>
                </div>
                <h3 className="text-base font-semibold text-white mt-7">
                  Contact Us
                </h3>
                <div className="flex flex-col gap-4 mt-4">
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Phone size={15} />
                    <Link href={"#"} className="text-xs font-medium">
                      +1 2137727192
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Mail size={15} />
                    <Link href={"#"} className="text-xs font-medium">
                      info@primerishta.com
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <UserRound size={15} />
                    <Link
                      href={"#"}
                      className="text-xs font-medium flex flex-col gap-2"
                    >
                      <span>Customer Support Hours:</span>
                      <span>11 AM – 8 PM (Mon to Fri)</span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="">
                <h3 className="text-base font-semibold text-white">
                  Browse Matches
                </h3>
                <div className="flex flex-col gap-4 mt-4">
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link
                      href={"/#explore-profile"}
                      className="text-xs font-medium"
                    >
                      By Religion
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link
                      href={"/#explore-profile"}
                      className="text-xs font-medium"
                    >
                      By Community
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link
                      href={"/#explore-profile"}
                      className="text-xs font-medium"
                    >
                      By Country
                    </Link>
                  </div>
                </div>
                <h3 className="text-base font-semibold text-white mt-7">
                  Help & Support
                </h3>
                <div className="flex flex-col gap-4 mt-4">
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link href={"#"} className="text-xs font-medium">
                      Help Center
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link href={"/faq"} className="text-xs font-medium">
                      FAQs
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link href={"/safety"} className="text-xs font-medium">
                      Safety & Privacy Tips
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link
                      href={"/service-agreement"}
                      className="text-xs font-medium"
                    >
                      Terms & Conditions
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link
                      href={"/privacy-policy"}
                      className="text-xs font-medium"
                    >
                      Privacy Policy
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link
                      href={"/refund-policy"}
                      className="text-xs font-medium"
                    >
                      Refund & Cancellation Policy
                    </Link>
                  </div>
                  <div className="flex gap-3 text-[#E8E8E8]">
                    <Link
                      href={"/help?p=abuse"}
                      className="text-xs font-medium"
                    >
                      Report Abuse
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-between px-[var(--padding-mb)] py-5.5 bg-[#364B5F]">
            <div className="">
              <h3 className="text-base font-semibold text-white">
                Coming Soon On
              </h3>
              <div className="flex gap-5 mt-2">
                <Image src={playstore} alt="PlayStore" width={34} height={34} />
                <Image src={appStore} alt="AppStore" width={34} height={34} />
              </div>
            </div>
            <div className="">
              <h3 className="text-base font-semibold text-white">
                Follow Us on
              </h3>
              <div className="flex gap-5 mt-2">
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
                  <Image
                    src={instagram}
                    alt="Instagram"
                    width={34}
                    height={34}
                  />
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-[#F1F1F1] flex gap-2.5 px-[var(--padding-mb)] py-2.5">
            <Copyright size={15} className="text-[#5F5F5F]" />
            <span className="text-[9px] font-medium text-[#4A4A4A] mt-1">
              Copyrights 2025 RISHTAPRIME PRIVATE LIMITED All Rights Reserved
            </span>
          </div>
        </Fragment>
      ) : (
        <Fragment>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 bg-[#405972] px-21 py-10">
            {data.map(({ heading, items, id: categoryId }) => (
              <div key={categoryId}>
                <h3 className="text-[22px] font-semibold text-white">
                  {heading}
                </h3>
                <div className="flex flex-col gap-4 mt-4">
                  {items.map(({ href, label, id, icon = "" }) => (
                    <div
                      key={categoryId - id}
                      className="flex gap-3 text-white"
                    >
                      {icon}
                      <Link
                        href={href}
                        className="text-base font-medium text-white"
                      >
                        {label}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="bg-[#364B5F] flex flex-col md:flex-row gap-12 md:gap-20 px-21 py-5.5">
            <div className="">
              <h3 className="text-[22px] font-semibold text-white">
                Newsletter -{" "}
                <span className="text-xs text-[#C1C1C1] ml-4 font-normal">
                  Stay connected with us for relationship tips, real stories &
                  updates!
                </span>
              </h3>
              <div className="flex gap-6 mt-4">
                <div className="relative w-full max-w-md">
                  <Input
                    type="email"
                    placeholder="Enter Your Email"
                    className="w-full h-full bg-[#3e5467] text-white text-[15px] font-normal placeholder:text-white border border-white/20 rounded-lg pr-10 focus:outline-none focus:ring-0 focus-visible:ring-0 py-2 pt-3 px-4"
                  />
                  <div className="absolute inset-y-0 right-3 text-white flex items-center pointer-events-none">
                    <Mail size={20} />
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="text-[15px] font-semibold text-[#364B5F] py-2 pt-3 h-full w-full max-w-[173px] text-center rounded-lg cursor-pointer"
                >
                  Subscribe
                </Button>
              </div>
            </div>
            <div className="mt-1">
              <h3 className="text-xl font-semibold text-white">
                Coming Soon On
              </h3>
              <div className="flex gap-5 mt-5">
                <Image src={playstore} alt="PlayStore" width={34} height={34} />
                <Image src={appStore} alt="AppStore" width={34} height={34} />
              </div>
            </div>
            <div className="mt-1 md:ml-12">
              <h3 className="text-xl font-semibold text-white">Follow Us on</h3>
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
                  <Image
                    src={instagram}
                    alt="Instagram"
                    width={34}
                    height={34}
                  />
                </Link>
              </div>
            </div>
          </div>
          <div className="bg-[#F1F1F1] flex gap-2.5 items-center px-21 py-[15px]">
            <Copyright size={23} className="text-[#5F5F5F]" />
            <span className="text-xs font-medium text-[#4A4A4A] mt-2">
              Copyrights 2025 RISHTAPRIME PRIVATE LIMITED All Rights Reserved
            </span>
          </div>
        </Fragment>
      )}
    </div>
  );
};

export default Footer;
