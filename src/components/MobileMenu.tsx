"use client";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { useState } from "react";

import { usePathname, useRouter } from "next/navigation";
import { useCountries } from "@/hooks/useCountries";
import { useReligions } from "@/hooks/useReligions";
import { generatePageUrl } from "@/lib/utils";
import { useLanguages } from "@/hooks/useLanguages";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const handleItemClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    const href = new URL(e.currentTarget.href).pathname;
    // timeout to prevent fliker
    setTimeout(() => {
      router.push(href);
    }, 250);
  };

  const pathname = usePathname();
  const isBlogPage = pathname === "/blog";

  const { data: countries = [] } = useCountries();
  const { data: religions = [] } = useReligions();
  const { data: languages = [] } = useLanguages();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger onClick={() => setOpen(true)} className="p-2 md:hidden">
        <Menu className="h-6 w-6" />
      </SheetTrigger>
      <SheetContent className="w-full p-4 [&>button]:hidden">
        <SheetHeader className="flex flex-row justify-between p-0 items-center">
          <SheetTitle className="text-base font-bold">
            {isBlogPage ? "Browse Blogs" : "Browse Website"}
          </SheetTitle>
          <SheetClose asChild className="!p-0">
            <Button
              variant="ghost"
              className="bg-transparent hover:bg-transparent focus-visible:bg-transparent cursor-pointer"
            >
              <X className="h-6 w-6" />
            </Button>
          </SheetClose>
        </SheetHeader>
        <div className="flex flex-col">
          {!isBlogPage && (
            <Link
              href="/stories"
              onClick={handleItemClick}
              className="text-sm font-semibold text-primary-foreground pb-2"
            >
              Success stories
            </Link>
          )}

          <Separator />
          {!isBlogPage && (
            <>
              <Accordion
                type="single"
                collapsible
                className="w-full"
                defaultValue="help"
              >
                <AccordionItem value="help">
                  <AccordionTrigger className="text-sm font-semibold text-primary-foreground pb-2 hover:no-underline [&>svg]:text-primary-foreground">
                    Help
                  </AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance">
                    <nav className="flex flex-col gap-4 mt-4">
                      <Link
                        href="/help"
                        onClick={handleItemClick}
                        className="text-sm"
                      >
                        Contact us
                      </Link>

                      <Link
                        href="/help"
                        onClick={handleItemClick}
                        className="text-sm"
                      >
                        Chat With us
                      </Link>
                      <Link
                        href="/faq"
                        onClick={handleItemClick}
                        className="text-sm"
                      >
                        FAQs
                      </Link>

                      <Link
                        href="/help"
                        onClick={handleItemClick}
                        className="text-sm"
                      >
                        Feedbacks
                      </Link>

                      <Link
                        href="/help"
                        onClick={handleItemClick}
                        className="text-sm"
                      >
                        Business Enquiries
                      </Link>
                    </nav>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Separator />
            </>
          )}
          <div className="py-4 space-y-6 font-tiro-gurmukhi">
            {/* Religion Section */}
            <div>
              <h3 className="text-[#B2B2B2] text-sm mb-2">Religion</h3>
              <div className="flex flex-wrap gap-3">
                {isBlogPage && (
                  <Link
                    href="#"
                    onClick={handleItemClick}
                    className="text-sm transition-colors text-primary hover:text-primary"
                  >
                    All Religions
                  </Link>
                )}
                {religions.map(({ slug, _id, name }) => (
                  <Link
                    key={_id}
                    href={generatePageUrl({ type: "religion", religion: slug })}
                    onClick={handleItemClick}
                    className="text-sm transition-colors hover:text-primary"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[#B2B2B2] text-sm mb-2">Countries</h3>
              <div className="flex flex-wrap gap-3">
                {isBlogPage && (
                  <Link
                    href="#"
                    onClick={handleItemClick}
                    className="text-sm transition-colors text-primary hover:text-primary"
                  >
                    All Countries
                  </Link>
                )}
                {countries.map(({ _id, slug, name }) => (
                  <Link
                    key={_id}
                    href={generatePageUrl({ type: "country", country: slug })}
                    onClick={handleItemClick}
                    className="text-sm transition-colors hover:text-primary"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Languages */}
            {isBlogPage && (
              <div>
                <h3 className="text-[#B2B2B2] text-sm mb-2">Languages</h3>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="#"
                    onClick={handleItemClick}
                    className="text-sm transition-colors text-primary hover:text-primary"
                  >
                    All Languages
                  </Link>
                  {languages.map(({ _id, name, slug }) => (
                    <Link
                      key={_id}
                      href={generatePageUrl({
                        type: "language",
                        language: slug,
                      })}
                      onClick={handleItemClick}
                      className="text-sm transition-colors hover:text-primary"
                    >
                      {name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
