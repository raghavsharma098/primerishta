"use client";
import Image from "next/image";
import bannerFaq from "@/images/banner-faq.jpg";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import FAQs from "@/components/FAQs";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { TFAQ, useFAQs } from "@/hooks/useFAQs";
import FAQSkeleton from "@/components/skeletons/FAQSkeleton";

const DetailFAQs = () => {
  const [activeCategory, setActiveCategory] = useState<string>("");
  const router = useRouter();
  const pathname = usePathname();
  const { data: topics = [], isLoading } = useFAQs();

  useEffect(() => {
    const slug = pathname.split("/").pop();

    if (slug) setActiveCategory(slug);
  }, [pathname]);

  const handleCategoryChange = (item: TFAQ) => {
    setActiveCategory(item.slug);
    router.push(`${item.slug}`, { scroll: false });
  };

  const activeData = useMemo(
    () => topics.find((cat) => cat.slug === activeCategory),
    [topics, activeCategory]
  );

  if (isLoading) {
    return <FAQSkeleton />;
  }

  return (
    <section className="flex flex-col items-center gap-4 pb-8 max-md:py-8">
      <div className="flex flex-col items-center max-md:gap-8 w-full md:h-[calc(100dvh-80px-48px)]">
        <div className="md:h-[38%] flex flex-col gap-4 items-center justify-center text-center px-[var(--padding-mb)]">
          <h1 className="text-2xl md:text-[32px] font-semibold text-primary-foreground">
            Frequently Asked Questions
          </h1>
          <p className="text-primary-foreground max-w-[680px]">
            PrimeRishta is eager to help you find your partner at the earliest.
            Our customer service team will be pleased to assist you anytime you
            have a query. You can contact our customer service team in one of
            the following ways.
          </p>
        </div>
        <div className="relative w-full aspect-[3/1] md:h-[62%]">
          <Image
            src={bannerFaq}
            alt="FAQ Banner"
            fill
            className="object-cover object-[center_30%] md:object-[center_35%]"
          />
        </div>
      </div>

      {/*search top section  */}
      <div className="w-full px px-[var(--padding-mb)] md:px-20 py-4 md:py-8">
        <div className="flex justify-between">
          <div className="flex flex-col gap-2 w-full max-w-[547px]">
            <label htmlFor="topics" className="text-sm md:text-lx font-medium">
              Search for more topics
            </label>
            <Input
              type="text"
              id="topics"
              placeholder="Search your queries"
              className="py-5 pt-6 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 placeholder:text-[#B2B2B2] bg-white"
            />
          </div>

          <div className="hidden md:flex flex-col gap-1">
            <label htmlFor="topics" className="text-sm md:text-base font-light">
              Chat With Customer Care
            </label>
            <Button
              variant="default"
              className="pt-3 px-3 md:py-5 md:pt-7 md:px-[17px] rounded-sm bg-primary text-white text-xs md:text-2xl font-semibold cursor-pointer"
            >
              Chat Now
            </Button>
          </div>
        </div>
        <Separator className="mt-4 md:mt-8" />
      </div>

      <div className="flex w-full mx-auto px-[var(--padding-mb)] md:px-20 gap-4 md:gap-16">
        {/* Sidebar */}
        <aside className="w-min max-w-[240px]">
          <h2 className="font-medium">Help Topics</h2>
          <Card className="mt-4 p-0 rounded-sm overflow-hidden">
            <CardContent className="p-0 text-wrap">
              {topics.map((item) => (
                <Button
                  key={item._id}
                  variant="default"
                  onClick={() => handleCategoryChange(item)}
                  className={`w-full justify-start bg-transparent text-xs md:text-base font-light px-2 pt-2 rounded-none hover:bg-[#6181FE] hover:text-white cursor-pointer flex-wrap ${
                    activeCategory === item.slug
                      ? "bg-[#6181FE] text-white"
                      : ""
                  }`}
                >
                  {item.topic}
                </Button>
              ))}
            </CardContent>
          </Card>
        </aside>

        {/* Main Content */}
        <main className="flex-1 space-y-4 max-md:mt-10">
          <h2 className="text-sm md:text-2xl font-medium">
            {activeData?.heading}
          </h2>
          <p
            className="text-xs md:text-base text-black whitespace-pre-line"
            dangerouslySetInnerHTML={{ __html: activeData?.description || "" }}
          />

          {activeData?.faqs?.length ? (
            <p className="text-xs md:text-xl font-light mt-4 md:mt-8">
              Total:{" "}
              <span className="font-medium">
                {activeData?.faqs?.length} Questions
              </span>
            </p>
          ) : (
            ""
          )}

          {/* FAQ Accordion */}
          <FAQs
            faqs={activeData?.faqs || []}
            className="!p-0"
            showMoreOption={false}
            showTitle={false}
          />
        </main>
      </div>

      {/* chat now section */}
      <div className="flex md:hidden flex-col gap-8 w-full max-w-[734px] mt-10 px-[var(--padding-mb)]">
        <Separator />
        <div className="flex gap-4 md:gap-8 px-4 md:px-6 items-center ">
          <svg
            width="73"
            height="61"
            viewBox="0 0 73 61"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#clip0_5175_11185)">
              <path
                d="M72.8797 21.1255V38.1296C72.8797 39.6764 72.6034 41.1224 72.0494 42.4681C71.496 43.8109 70.6722 45.0297 69.5738 46.1269C69.0982 46.5996 68.5982 47.0231 68.0756 47.3961C67.5383 47.7793 66.9891 48.1043 66.4286 48.3712C66.399 48.3854 66.3687 48.3991 66.3385 48.4109C65.6208 48.7448 64.8735 48.9957 64.0972 49.1648C63.2923 49.3397 62.4584 49.4275 61.5973 49.4275H56.5298H56.5197H56.5097H56.499H56.4889H56.2185C56.3258 49.7697 56.4379 50.109 56.5541 50.4453C56.8833 51.396 57.254 52.3325 57.6662 53.2512L57.6721 53.2636C58.0434 54.1124 58.541 54.9391 59.1608 55.7458C59.7996 56.5773 60.5807 57.4017 61.5006 58.2172C62.1583 58.7996 62.22 59.8055 61.6376 60.4632C61.2278 60.9265 60.608 61.0937 60.0469 60.949C58.0701 60.4366 56.2042 59.7966 54.4463 59.0303C52.6878 58.264 51.0289 57.3655 49.4684 56.3377L49.4655 56.3424C47.9157 55.3288 46.465 54.1877 45.1175 52.9214C43.9758 51.8479 42.9088 50.6837 41.9195 49.4269H41.381H41.3709H41.3608H41.3501H41.34H36.2732C35.2181 49.4269 34.208 49.2952 33.2437 49.0349C32.2781 48.7739 31.3576 48.3771 30.4846 47.8469C29.7337 47.392 29.4935 46.4146 29.9478 45.6631C30.4027 44.9117 31.3802 44.672 32.1316 45.1269C32.73 45.4899 33.3753 45.7657 34.0675 45.9531C34.7555 46.1388 35.4909 46.2331 36.2738 46.2331H41.3406H41.3507H41.3614H41.3715H41.3815H42.6994V46.2396C43.1822 46.2396 43.6596 46.4596 43.9722 46.8754C44.9775 48.2182 46.0878 49.4601 47.3018 50.6006C48.5005 51.7269 49.8059 52.7518 51.2133 53.6723L51.2098 53.677L51.2133 53.6788C52.5502 54.5596 53.9843 55.3413 55.5156 56.0215C55.2268 55.5311 54.9724 55.0358 54.7535 54.5358C54.317 53.5608 53.9149 52.5413 53.5477 51.4808C53.1984 50.4725 52.8858 49.4364 52.6095 48.3759C52.5478 48.2057 52.514 48.0219 52.514 47.8303C52.514 46.9483 53.2293 46.2337 54.1106 46.2337H56.4895H56.4996H56.5103H56.5203H56.5304H61.5978C62.2396 46.2337 62.8481 46.1714 63.4234 46.0463C63.9708 45.9276 64.4916 45.7539 64.9844 45.5267C65.0082 45.5142 65.0325 45.5018 65.0574 45.4893C65.4737 45.2912 65.8646 45.0617 66.2305 44.8013C66.6113 44.5297 66.9784 44.2195 67.3301 43.8696C68.1249 43.0748 68.7168 42.2048 69.1065 41.2594C69.4943 40.3175 69.6877 39.2743 69.6877 38.1308V21.1267C69.6877 19.9897 69.4943 18.9506 69.1065 18.01C68.7168 17.0658 68.1249 16.1957 67.3301 15.4009L67.3236 15.395C66.5289 14.5997 65.6588 14.0084 64.7152 13.6187C63.7745 13.2308 62.7354 13.0375 61.5984 13.0375H57.0304H53.7019C52.82 13.0375 52.1047 12.3222 52.1047 11.4402C52.1047 10.5583 52.82 9.84303 53.7019 9.84303H57.0304H61.5984C63.1387 9.84303 64.5805 10.1194 65.9251 10.674C67.2631 11.2261 68.4807 12.0482 69.5756 13.143L69.5792 13.146L69.5821 13.149L69.5833 13.1501C70.6776 14.2456 71.499 15.462 72.0512 16.7995C72.6033 18.1422 72.8797 19.5846 72.8797 21.1255ZM28.7088 3.19442H19.1807H11.2837C10.1467 3.19442 9.1076 3.38777 8.16694 3.77565C7.22273 4.16532 6.35266 4.75723 5.55791 5.55198L5.55198 5.5585C4.75664 6.35325 4.16532 7.22332 3.77565 8.16753C3.38777 9.10819 3.19442 10.1473 3.19442 11.2843V28.2883C3.19442 29.4324 3.38777 30.4751 3.77565 31.4175C4.16532 32.3635 4.75723 33.2336 5.55198 34.0277C6.35147 34.8219 7.2257 35.4162 8.17406 35.8082C9.11353 36.1961 10.1503 36.3918 11.2837 36.3918H18.7691C19.6511 36.3918 20.3664 37.1065 20.3664 37.9884C20.3664 38.18 20.3325 38.3639 20.2709 38.5341C19.9951 39.594 19.6819 40.6307 19.3326 41.639C18.9649 42.6994 18.5633 43.7195 18.1262 44.694C17.9074 45.194 17.6535 45.6892 17.3641 46.1797C18.8961 45.4994 20.3296 44.7177 21.667 43.837L21.67 43.8352L21.667 43.8304C23.0744 42.91 24.3792 41.8857 25.5785 40.7582C26.7926 39.6183 27.9028 38.3751 28.9081 37.0336C29.2201 36.6172 29.6975 36.3978 30.1809 36.3972V36.3912H36.6059C37.7393 36.3912 38.7761 36.1955 39.7155 35.8076C40.6639 35.4156 41.5381 34.8213 42.3382 34.0271C43.133 33.2324 43.7249 32.3623 44.1145 31.4169C44.5018 30.4745 44.6952 29.4318 44.6952 28.2877V11.2837C44.6952 10.1467 44.5018 9.10759 44.1145 8.16694C43.7249 7.22273 43.133 6.35266 42.3382 5.55791L42.3317 5.55139C41.5364 4.75664 40.6669 4.16473 39.7227 3.77506C38.782 3.38718 37.7429 3.19383 36.6059 3.19383L28.7088 3.19442ZM19.1807 0H28.7088H36.6053C38.1456 0 39.588 0.276383 40.9326 0.830929C42.27 1.38251 43.487 2.20454 44.5819 3.2988L44.5831 3.2994L44.5861 3.30296L44.5896 3.30592C45.6839 4.40196 46.5059 5.61841 47.0581 6.95702C47.6132 8.30157 47.889 9.74399 47.889 11.2837V28.2877C47.889 29.8345 47.6126 31.2805 47.0581 32.6268C46.5053 33.9696 45.6809 35.1878 44.5831 36.2857C43.4864 37.3746 42.267 38.1984 40.9255 38.7523C39.5839 39.3063 38.1438 39.5851 36.6053 39.5851H30.9597C29.9698 40.8412 28.9034 42.0067 27.7617 43.0796C26.4136 44.3464 24.9634 45.4876 23.4131 46.5012L23.4107 46.4964C21.8497 47.5243 20.1914 48.4228 18.4329 49.1891C16.6749 49.9553 14.809 50.5959 12.8322 51.1083C12.2718 51.253 11.6514 51.0852 11.241 50.622C10.6591 49.9637 10.7202 48.9578 11.3786 48.3759C12.299 47.5604 13.0796 46.736 13.7189 45.9045C14.3387 45.0985 14.8351 44.2705 15.207 43.4218L15.2129 43.4093C15.6251 42.4906 15.9958 41.5541 16.325 40.604C16.4412 40.2677 16.5533 39.9285 16.6607 39.5857H11.2831C9.74458 39.5857 8.30454 39.3063 6.96355 38.7529C5.62137 38.1984 4.40196 37.3746 3.30592 36.2863C2.2081 35.1884 1.38369 33.9702 0.830929 32.6274C0.276383 31.2811 0 29.8351 0 28.2883V11.2843C0 9.74399 0.276383 8.30157 0.830929 6.95762C1.3831 5.62018 2.20454 4.40315 3.2988 3.3077L3.29999 3.30651L3.30296 3.30355L3.30592 3.29999C4.40137 2.20573 5.61841 1.38369 6.95643 0.831522C8.30158 0.276383 9.74399 0 11.2837 0H19.1807Z"
                fill="#C10475"
              />
            </g>
            <defs>
              <clipPath id="clip0_5175_11185">
                <rect width="72.8797" height="61" fill="white" />
              </clipPath>
            </defs>
          </svg>
          <h2 className="text-xs md:text-2xl text-black">
            Chat live with our customer service team. Get answers instantly
          </h2>
          <Button
            variant="default"
            className="pt-3 px-3 md:py-5 md:pt-7 md:px-[17px] rounded-sm bg-primary text-white text-xs md:text-2xl font-semibold"
          >
            Chat Now
          </Button>
        </div>
        <Separator />
      </div>
    </section>
  );
};

export default DetailFAQs;
