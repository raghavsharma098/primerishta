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
import MobileMenu from "./MobileMenu";
import { countries, languages, religions } from "@/lib/data";
import { navItem } from "@/lib/types";
import { ScrollArea } from "./ui/scroll-area";

const HeaderBlog = () => {
  return (
    <div
      className={`w-full z-50 flex items-center justify-between px-6 md:px-12 h-[80px] shadow-md font-bold`}
    >
      {/* Logo */}
      <Link className="flex items-center" href="/">
        <Image
          src="/pr_logo.png"
          alt="PrimeRishta Logo"
          width={120}
          height={40}
          priority
          className="object-contain w-32 md:w-36 h-auto"
        />
      </Link>

      {/* Navigation */}
      <div className="flex items-center space-x-3.5  font-medium">
        <NavigationMenu className="hidden md:block z-50" viewport={false}>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className="bg-transparent gap-2 hover:bg-transparent focus:bg-transparent active:bg-transparent data-[state=open]:focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:hover:bg-transparent  font-medium cursor-pointer font-anek-gurmukhi text-[#434343] text-base"
              >
                <Link href="/">Home</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent gap-2 hover:bg-transparent focus:bg-transparent active:bg-transparent data-[state=open]:focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:hover:bg-transparent  font-medium cursor-pointer font-anek-gurmukhi text-[#434343] text-base">
                Countries
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px] gap-4  font-anek-gurmukhi">
                  <li>
                    {countries.map(({ href, name }: navItem) => (
                      <NavigationMenuLink
                        asChild
                        key={name}
                        className="hover:bg-[#F5F7FF]"
                      >
                        <Link href={href}>{name}</Link>
                      </NavigationMenuLink>
                    ))}
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent gap-2 hover:bg-transparent focus:bg-transparent active:bg-transparent data-[state=open]:focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:hover:bg-transparent  font-medium cursor-pointer font-anek-gurmukhi text-[#434343] text-base">
                Religion
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px] gap-4  font-anek-gurmukhi">
                  <li>
                    {religions.map(({ href, name }: navItem) => (
                      <NavigationMenuLink
                        asChild
                        key={name}
                        className="hover:bg-[#F5F7FF]"
                      >
                        <Link href={href}>{name}</Link>
                      </NavigationMenuLink>
                    ))}
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent gap-2 hover:bg-transparent focus:bg-transparent active:bg-transparent data-[state=open]:focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:hover:bg-transparent  font-medium cursor-pointer font-anek-gurmukhi text-[#434343] text-base">
                Languages
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px] gap-4  font-anek-gurmukhi">
                  <li>
                    <ScrollArea className="h-64">
                      {languages.map(({ href, name }: navItem) => (
                        <NavigationMenuLink
                          asChild
                          key={name}
                          className="hover:bg-[#F5F7FF]"
                        >
                          <Link href={href}>{name}</Link>
                        </NavigationMenuLink>
                      ))}
                    </ScrollArea>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className="bg-transparent gap-2 hover:bg-transparent focus:bg-transparent active:bg-transparent data-[state=open]:focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:hover:bg-transparent  font-medium cursor-pointer font-anek-gurmukhi text-[#434343] text-base"
              >
                <Link href="/help">Contact</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      <Button
        className="rounded-md px-4 md:px-15 py-4 pt-5 md:py-5 md:pt-6 cursor-pointer font-bold text-white"
        asChild
      >
        <Link href="#">Get Started</Link>
      </Button>
      <MobileMenu />
    </div>
  );
};

export default HeaderBlog;
