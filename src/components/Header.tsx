"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";
import { usePathname } from "next/navigation";
import MobileMenu from "./MobileMenu";
import config from "@/lib/config";
// import HeaderBlog from "./HeaderBlog";

const Header = () => {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  // const isBlogPage = pathname.startsWith("/blog");

  // if (isBlogPage) {
  //   return <HeaderBlog />;
  // }

  return (
    <div
      className={`${
        isHomePage ? "absolute" : ""
      } w-full z-50 flex items-center justify-between px-6 md:px-12 h-[80px] bg-black/70 font-bold`}
    >
      {/* Logo */}
      <Link className="flex items-center" href="/">
        <Image
          src="/pr_logo.png"
          alt="PrimeRishta Logo"
          width={120}
          height={40}
          priority
          className="object-contain invert brightness-0 w-32 md:w-36 h-auto"
        />
      </Link>

      {/* Navigation */}
      <div className="flex items-center space-x-3.5 text-white font-medium">
        <Link href="/stories" className="hidden md:block">
          Success stories
        </Link>
        <NavigationMenu className="hidden md:block">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent gap-2 hover:bg-transparent focus:bg-transparent focus:text-white hover:text-white active:bg-transparent data-[state=open]:focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:hover:bg-transparent data-[state=open]:text-white font-bold cursor-pointer font-anek-gurmukhi ">
                <svg
                  width="33"
                  height="32"
                  viewBox="0 0 33 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M25.5 11.5H24.9747C24.7136 7.04614 21.0178 3.5 16.5 3.5C11.9822 3.5 8.28638 7.04614 8.02533 11.5H7.5C6.78125 11.5 6.07227 11.6401 5.3916 11.9165C5.13574 12.0205 5.0127 12.3125 5.11719 12.5684C5.21973 12.8232 5.51074 12.9463 5.76855 12.8433C6.32812 12.6152 6.91113 12.5 7.5 12.5H10V21.5H7.5C5.01855 21.5 3 19.4814 3 17C3 16.4312 3.10938 15.8677 3.3252 15.3247C3.42676 15.0684 3.30176 14.7773 3.04492 14.6753C2.79004 14.5732 2.49805 14.6987 2.39551 14.9556C2.13281 15.6162 2 16.3042 2 17C2 20.0322 4.46777 22.5 7.5 22.5H10.5C10.7764 22.5 11 22.2764 11 22V12C11 11.7236 10.7764 11.5 10.5 11.5H9.02533C9.12097 10.0598 9.62219 8.73181 10.4195 7.62653L11.4365 8.64355C11.5371 8.74463 11.6768 8.7915 11.8203 8.78906C11.9629 8.78076 12.0957 8.71094 12.1836 8.59863C13.2295 7.26465 14.8027 6.5 16.5 6.5C18.1973 6.5 19.7705 7.26465 20.8164 8.59863C20.9043 8.71094 21.0371 8.78076 21.1797 8.78906C21.1895 8.78955 21.2002 8.79004 21.21 8.79004C21.3418 8.79004 21.4697 8.73779 21.5635 8.64355L22.5805 7.62653C23.3778 8.73181 23.879 10.0598 23.9747 11.5H22.5C22.2236 11.5 22 11.7236 22 12V22C22 22.2764 22.2236 22.5 22.5 22.5H23.9495C23.7042 24.1917 22.2585 25.5 20.5 25.5H18.9495C18.7172 24.36 17.7076 23.5 16.5 23.5C15.1211 23.5 14 24.6211 14 26C14 27.3789 15.1211 28.5 16.5 28.5C17.7076 28.5 18.7172 27.64 18.9495 26.5H20.5C22.8102 26.5 24.697 24.7438 24.9495 22.5H25.5C28.5322 22.5 31 20.0322 31 17C31 13.9673 28.5322 11.5 25.5 11.5ZM21.2383 7.55469C20.0156 6.24219 18.3184 5.5 16.5 5.5C14.6816 5.5 12.9844 6.24219 11.7617 7.55469L11.0596 6.85254C12.4275 5.40747 14.3577 4.5 16.5 4.5C18.6423 4.5 20.5725 5.40747 21.9404 6.85254L21.2383 7.55469ZM16.5 27.5C15.6729 27.5 15 26.8271 15 26C15 25.1729 15.6729 24.5 16.5 24.5C17.3271 24.5 18 25.1729 18 26C18 26.8271 17.3271 27.5 16.5 27.5ZM25.5 21.5H23V12.5H25.5C27.9814 12.5 30 14.5186 30 17C30 19.4814 27.9814 21.5 25.5 21.5Z"
                    fill="white"
                  />
                  <path
                    d="M9 19V15C9 14.7236 8.77637 14.5 8.5 14.5C8.22363 14.5 8 14.7236 8 15V19C8 19.2764 8.22363 19.5 8.5 19.5C8.77637 19.5 9 19.2764 9 19ZM24.5 14.5C24.2236 14.5 24 14.7236 24 15V19C24 19.2764 24.2236 19.5 24.5 19.5C24.7764 19.5 25 19.2764 25 19V15C25 14.7236 24.7764 14.5 24.5 14.5Z"
                    fill="white"
                  />
                  <path
                    d="M3.92407 14.0098C4.20021 14.0098 4.42407 13.7859 4.42407 13.5098C4.42407 13.2336 4.20021 13.0098 3.92407 13.0098C3.64793 13.0098 3.42407 13.2336 3.42407 13.5098C3.42407 13.7859 3.64793 14.0098 3.92407 14.0098Z"
                    fill="white"
                  />
                </svg>
                <span className="mt-2">Help</span>
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px] gap-4  font-anek-gurmukhi">
                  <li>
                    <NavigationMenuLink asChild className="hover:bg-[#F5F7FF]">
                      <Link href="/help">Contact us</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild className="hover:bg-[#F5F7FF]">
                      <Link href="/help">Chat with Customer care</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild className="hover:bg-[#F5F7FF]">
                      <Link href="/faq">FAQs</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild className="hover:bg-[#F5F7FF]">
                      <Link href="/help">Feedback</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild className="hover:bg-[#F5F7FF]">
                      <Link href="/help">Business Enquiries</Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <Button
          variant="ghost"
          className="bg-transparent border border-white rounded-md px-3 md:px-8 py-3 pt-4 md:py-5 md:pt-6 cursor-pointer "
          asChild
        >
          <Link href={config.SIGNUP_URI} target="_blank">
            Free Sign Up
          </Link>
        </Button>
        <MobileMenu />
      </div>
    </div>
  );
};

export default Header;
