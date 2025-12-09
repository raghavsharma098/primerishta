"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CalendarIcon,
  CoupleIcon,
  ProblemSolvingIcon,
  TimelineIcon,
  Whatsapp,
} from "@/lib/icons";
import { cn } from "@/lib/utils";
import {
  BadgeCheck,
  CircleCheck,
  XCircle,
  PhoneCall,
  MessageSquareText,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { ComponentType, SVGProps, useMemo, useState } from "react";

import avi from "@/images/managers/avi.jpeg";
import Durgesh from "@/images/managers/durgesh.jpeg";
import gagandeepPic from "@/images/managers/gagandeep.jpg";
import {
  Carousel,
  CarouselContent,
  CarouselDotNavigation,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import FAQs, { FaqType } from "@/components/FAQs";
import useMedia from "use-media";
import config from "@/lib/config";

type featureType = {
  name: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  isActive: boolean;
};
type planType = {
  id: string | number;
  name: string;
  validity: string;
  features: Array<featureType>;
  isPopular: boolean;
  subscribes: number;
};

type MemberProps = {
  id: number;
  name: string;
  avatar: string;
  experience: number | string;
  clients: number | string;
  content: string;
};

const Membership = () => {
  const isMobile = useMedia({ maxWidth: 767 });
  const plans: planType[] = useMemo(
    () => [
      {
        name: "Free Plan",
        id: "freeplan",
        validity: "0/Month",
        isPopular: false,
        subscribes: 0,
        features: [
          {
            name: "Profile Creation",
            icon: CircleCheck,
            isActive: true,
          },
          {
            name: "Shortlist and send interest",
            icon: CircleCheck,
            isActive: true,
          },
          {
            name: "View detail profile information of your prospect matches",
            icon: CircleCheck,
            isActive: true,
          },
          {
            name: "Get a personalized relationship manager",
            icon: XCircle,
            isActive: false,
          },
          {
            name: "Screening Potential Matches",
            icon: XCircle,
            isActive: false,
          },
          {
            name: "Providing Feedback",
            icon: XCircle,
            isActive: false,
          },
          {
            name: "Get up to 2X more matches weekly.",
            icon: XCircle,
            isActive: false,
          },
          {
            name: "Guranteed Rishta",
            icon: XCircle,
            isActive: false,
          },
          {
            name: "Get featured spotlight",
            icon: XCircle,
            isActive: false,
          },
          {
            name: "Facilitating Meetings",
            icon: XCircle,
            isActive: false,
          },
          {
            name: "Communication",
            icon: XCircle,
            isActive: false,
          },
        ],
      },
      {
        name: "Pro Plan",
        id: "proplan",
        validity: "**/5 Month",
        isPopular: true,
        subscribes: 123,
        features: [
          {
            name: "All features of the <b>Free Plan</b>",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "5 Month Premium plan",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "Get a personalized relationship manager",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "Screening Potential Matches",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "Providing Feedback",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "View contact details",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "Guranteed Rishta",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "Facilitating Meetings",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "Communication",
            icon: BadgeCheck,
            isActive: true,
          },
        ],
      },
      {
        name: "Executive Plan",
        id: "executiveplan",
        validity: "**/Unlimited",
        isPopular: false,
        subscribes: 0,
        features: [
          {
            name: "All features of the <b>Free Plan</b>",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "Unlimited Premium plan",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "Get a personalized relationship manager",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "Screening Potential Matches",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "Providing Feedback",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "View contact details",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "Guranteed Rishta",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "Facilitating Meetings",
            icon: BadgeCheck,
            isActive: true,
          },
          {
            name: "Communication",
            icon: BadgeCheck,
            isActive: true,
          },
        ],
      },
    ],
    []
  );

  const members: MemberProps[] = [
    {
      id: 1,
      avatar: avi.src,
      name: "Avi Kalawat",
      experience: "6+",
      clients: "1000+",
      content:
        "Avi brings 6+ years of focused matchmaking experience and has successfully assisted over 1000+ clients across diverse communities. Hailing from India and equipped with a strong service-oriented mindset, he excels in understanding family expectations, lifestyle preferences, and compatibility factors. At Primerishta, Avi is valued for his patient communication, detailed profiling, and ability to deliver honest, result-driven guidance that helps clients move forward with confidence.",
    },
    {
      id: 2,
      avatar: Durgesh.src,
      name: "Durgesh Sharma",
      experience: "5+",
      clients: "600+",
      content:
        "With 5 years of experience and 600+ clients assisted, Durgesh Sharma brings a balanced approach to modern matchmaking. Originally from Madhya Pradesh, he blends cultural understanding with practical guidance. At Primerishta, he is valued for his clear communication and ability to identify compatibility with sincerity and precision.",
    },
    {
      id: 3,
      avatar: gagandeepPic.src,
      name: "Gagandeep Singh",
      experience: "7+",
      clients: "1200+",
      content:
        "With 7+ years of experience in premium matchmaking, Gagandeep Singh has guided more than 1200+ clients in finding meaningful and compatible partnerships. Born and raised in Punjab with a strong academic background, he brings cultural sensitivity, clarity, and genuine commitment to every profile he handles. At Primerishta, he specialises in Sikh, Punjabi, and North Indian matches, offering personalised guidance that simplifies decisions and builds trust throughout the journey.",
    },
  ];

  const [activeCategory, setActiveCategory] = useState<string>("proplan");

  const activeData = useMemo(
    () => plans.find((cat) => cat.id === activeCategory),
    [plans, activeCategory]
  );

  const matchMakers = [
    {
      id: 1,
      Icon: CalendarIcon,
      title: (
        <>
          Save Time,
          <br /> Minimize Effort
        </>
      ),
      description: "Streamline partner search",
    },
    {
      id: 2,
      Icon: CoupleIcon,
      title: (
        <>
          Verified <br /> Matches
        </>
      ),
      description: "Genuine, trusted profiles only.",
    },

    {
      id: 4,
      Icon: TimelineIcon,
      title: (
        <>
          Tailored <br /> Preferences
        </>
      ),
      description: "Matches that suit you best.",
    },
    {
      id: 3,
      Icon: ProblemSolvingIcon,
      title: (
        <>
          Expert <br /> Guidance
        </>
      ),
      description: "Help from real matchmakers.",
    },
  ];

  const faqsList: FaqType[] = [
    {
      _id: 1,
      question: "What benefits do I get with a Primerishta membership?",
      answer:
        "With a Primerishta membership, you gain access to premium features such as unlimited profile views, the ability to contact verified matches directly, priority listing in search results, and a dedicated relationship manager for personalized support (in select plans).",
    },
    {
      _id: 2,
      question: "Is my personal information safe with Primerishta?",
      answer:
        "Yes, your privacy is our top priority. We use advanced encryption and security protocols to ensure your data is protected. You can also control who views your profile and contact details.",
    },
    {
      _id: 3,
      question: "Can I upgrade or downgrade my membership later?",
      answer:
        "Absolutely. You can upgrade your membership anytime for additional benefits. Downgrading is also possible after your current plan ends. Our support team is happy to assist you with the transition.",
    },
    {
      _id: 4,
      question: "What is the difference between free and paid membership?",
      answer:
        "Free members can create a profile, browse matches, and receive limited responses. Paid members enjoy full access to messaging, detailed profile views, contact numbers, and premium customer support, significantly increasing your chances of finding a match.",
    },
    {
      _id: 5,
      question: "Are there any hidden charges with the membership plans?",
      answer:
        "No, all our pricing is transparent. The membership fee includes all listed features. Optional add-on services like horoscope matching or personalized matchmaking may have separate charges, which are always clearly mentioned.",
    },
    {
      _id: 6,
      question: "How do I cancel my membership or request a refund?",
      answer:
        "You can cancel auto-renewal of your membership anytime from your account settings. Refunds are subject to our refund policy, which is available on the Terms & Conditions page. For assistance, our customer support team is always available.",
    },
  ];

  return (
    <section className="flex flex-col items-center gap-4 py-4 mt-8">
      <h1 className="text-2xl md:text-[2rem] font-semibold text-center px-[var(--padding-mb)]">
        Tailored Membership Plans
      </h1>
      <p className="text-sm text-center md:max-w-[680px] px-[var(--padding-mb)]">
        Primerishta’s tailored membership plans offer personalized matchmaking
        services to suit every individual’s needs. Choose from flexible,
        affordable options and enjoy a seamless experience in finding your
        perfect life partner.
      </p>

      <div className="flex flex-col md:flex-row w-full gap-4 justify-center md:gap-16 mt-6 px-[var(--padding-mb)] md:px-20 py-4 ">
        {/* Sidebar */}
        <aside className="flex-1 max-w-[500px]">
          <h2 className="text-lg max-md:text-center md:text-2xl font-medium">
            Pricing Plan
          </h2>
          <p className="text-sm font-light max-md:text-center mt-2">
            You must be logged in to see detailed plans and prices
          </p>
          <div className="p-0 flex flex-col gap-6 mt-4">
            {plans.map(({ id, name, validity }: planType) => (
              <>
                <Button
                  key={id}
                  variant="outline"
                  onClick={() => setActiveCategory(id as string)}
                  className={`w-full justify-between items-center bg-transparent text-xs md:text-base font-light px-3 h-21 rounded-xl hover:bg-transparent hover:border-[#6181FE]  cursor-pointer border  ${
                    activeCategory === id
                      ? "border-[#6181FE] text-[#6181FE] hover:text-[#6181FE]"
                      : ""
                  }`}
                >
                  <div className="flex gap-4 pt-1">
                    <div
                      className={cn(
                        "size-5 rounded-full border-2 flex items-center justify-center",
                        activeCategory === id
                          ? "border-0 bg-[#6181FE]"
                          : "border-black"
                      )}
                    >
                      <div className="size-2.5 shrink-0 bg-white rounded-full" />
                    </div>
                    <span
                      className={cn(
                        "text-lg font-medium",
                        activeCategory === id ? "font-bold" : ""
                      )}
                    >
                      {name}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "text-xl md:text-2xl font-semibold pt-1",
                      activeCategory === id ? "text-[#6181FE]" : ""
                    )}
                  >
                    {validity}
                  </p>
                </Button>
                {activeData?.id === id && isMobile && (
                  <RenderPlanContent selectedPlan={activeData} />
                )}
              </>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        {!isMobile && (
          <div className="flex-1 flex flex-col items-end gap-8 max-w-3xl">
            <RenderPlanContent selectedPlan={activeData ?? null} />
          </div>
        )}
      </div>

      {/*payment help section */}
      <div className="w-full max-md:mt-6 px-[var(--padding-mb)] md:px-20">
        <h2 className="text-base md:text-xl font-medium max-md:text-center">
          Need help for making payment?
        </h2>
        <ul className="flex divide-x-2 mt-5 max-md:justify-center ">
          <li className="pr-4 md:pr-6">
            <Link
              href="/help"
              className="flex gap-2 text-base md:text-xl font-medium text-[#6181FE]"
            >
              <PhoneCall className="size-4 md:size-6" />
              Contact Us
            </Link>
          </li>
          <li className="px-4 md:px-6">
            <Link
              href="#"
              className="flex gap-2 text-base md:text-xl font-medium text-[#6181FE]"
            >
              <MessageSquareText className="size-4 md:size-6" />
              Chat
            </Link>
          </li>
          <li className="pl-4 md:pl-6">
            <Link
              href="/help"
              className="flex gap-2 text-base md:text-xl font-medium text-[#6181FE]"
            >
              <Whatsapp className="size-4 md:size-6" />
              Whatsapp
            </Link>
          </li>
        </ul>
      </div>

      <div className="w-full md:px-20 py-10 bg-[#FAFCFD]">
        {/* Relationship managers */}
        <div className="w-full flex flex-col items-center gap-4 py-10">
          <h2 className="text-2xl md:text-[2.5rem] font-medium text-center">
            Meet Our
            <br />
            <span className="font-bold text-primary">
              Relationship Managers
            </span>
          </h2>
          <p className="text-base text-center md:max-w-[405px] px-[var(--padding-mb)]">
            Our Relationship managers use their rich experience and unwavering
            focus to help you find the right one.
          </p>
          <Carousel className="w-full flex flex-col mt-6">
            <CarouselContent>
              {members.map(
                ({ id, avatar, clients, content, experience, name }) => (
                  <CarouselItem
                    key={id}
                    className="text-center basis-[65%] sm:basis-1/2 md:basis-1/3"
                  >
                    <div className="w-full flex flex-col items-center p-4 md:p-2 pb-4 rounded-lg border-2 md:border border-[#D2DBFA]">
                      <div className="relative w-full aspect-[91/94] max-md:max-w-24 md:aspect-[292/178] overflow-hidden rounded-full md:rounded-md">
                        <Image
                          src={avatar}
                          alt=""
                          fill
                          className="object-cover"
                        />
                      </div>
                      <h3 className="text-sm md:text-lg text-center mt-4">
                        {name}
                      </h3>
                      <h4 className="text-xs md:text-base font-semibold text-center">
                        {experience} Years Experience | {clients} Clients
                      </h4>
                      <p className="text-xs md:text-sm font-light text-center mt-4 px-4 line-clamp-5 md:line-clamp-4">
                        {content}
                      </p>
                    </div>
                  </CarouselItem>
                )
              )}
            </CarouselContent>
            <div className="flex justify-evenly md:justify-center items-center gap-4 md:gap-12 mt-8 w-full">
              <CarouselPrevious className="relative translate-0 left-0 text-[#6181FE] border-[#6181FE] hover:text-[#6181FE] cursor-pointer" />
              <CarouselDotNavigation className="size-2 [&.selected]:w-10 [&.selected]:bg-[#6181FE] border-[#6181FE]" />
              <CarouselNext className="relative translate-0 right-0 text-[#6181FE] border-[#6181FE] hover:text-[#6181FE] cursor-pointer" />
            </div>
          </Carousel>
        </div>
        {/* matchmakers */}
        <div className="w-full flex flex-col items-center gap-10 pt-10 px-[var(--padding-mb)]">
          <h2 className="text-lg md:text-2xl font-light text-center max-w-[233px] md:max-w-[381px]">
            Get personalized match making with the help of our{" "}
            <span className="font-bold text-primary">Matchmakers</span>
          </h2>
          <div className="w-full grid grid-cols-2 md:flex  gap-10 md:gap-4 justify-between ">
            {matchMakers.map(({ Icon, description, id, title }) => (
              <div
                key={id}
                className="flex flex-col max-md:items-center max-md:text-center gap-2 "
              >
                <Icon className="size-20" />
                <h3 className="text-base md:text-xl font-semibold text-[#242424] mt-2">
                  {title}
                </h3>
                <p className="text-sm md:text-base font-medium text-[#676767] max-md:px-4 ">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <Link href={config.SIGNUP_URI} target="_blank">
            <Button className="text-base max-md:w-full font-bold text-white px-11 py-5 pt-6 mt-4 cursor-pointer">
              Register FREE
            </Button>
          </Link>
        </div>
      </div>

      {/* FAQs */}
      <FAQs faqs={faqsList} className="w-full items-center mt-10" />
    </section>
  );
};

export default Membership;

const RenderPlanContent = ({
  selectedPlan,
}: {
  selectedPlan: planType | null;
}) => {
  return (
    <>
      <main className="space-y-4">
        <Card className={`w-full h-full p-0 `}>
          <CardContent className={`flex flex-col gap-4 p-4 md:p-8 `}>
            <div className="flex justify-between gap-8 ">
              <div className="">
                <h3 className="w-full text-lg md:text-[20px] font-medium">
                  Features
                </h3>
                <p className="text-xs md:text-sm">
                  This pricing plan includes the following features
                </p>
              </div>
              {selectedPlan?.isPopular && (
                <div className="flex flex-col max-md:items-end">
                  <p className="w-max max-md:text-xs bg-primary text-white px-2 pt-1 rounded-xl">
                    Most Popular
                  </p>
                  <p className="text-xs mt-2 max-md:text-right">
                    <b>{selectedPlan?.subscribes}</b> People has brought this
                    plan
                  </p>
                </div>
              )}
            </div>
            {/* features */}
            <div className={`grid lg:grid-cols-2 gap-3 md:gap-5 mt-4`}>
              {selectedPlan?.features.map((feature) => (
                <div
                  key={feature.name}
                  className={`flex gap-3 md:gap-4 text-sm md:text-lg ${
                    feature.isActive
                      ? "text-primary-foreground"
                      : "text-[#8F8C8C]"
                  }`}
                >
                  <feature.icon
                    className={`size-4 md:size-5 shrink-0 ${
                      feature.isActive ? "text-[#93C37D]" : ""
                    }`}
                  />
                  <span dangerouslySetInnerHTML={{ __html: feature.name }} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
      {/* Login button */}
      <Button className="bg-[#6181FE] hover:bg-[#6181FE]/90 text-white text-lg font-semibold px-11 py-6 pt-7 w-full md:w-[284px] cursor-pointer">
        Login
      </Button>
    </>
  );
};
