import React, { ComponentType, SVGProps } from "react";
import { Card, CardContent } from "./ui/card";
import { CircleCheck, XCircle, BadgeCheck } from "lucide-react";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import useMedia from "use-media";
import Link from "next/link";

type featureType = {
  name: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  isActive: boolean;
};
type planType = {
  id: string | number;
  name: string;
  features: Array<featureType>;
  buttonText: string;
};

const MembershipPlan = () => {
  const isMobile = useMedia({ maxWidth: 767 });
  const plans: planType[] = [
    {
      name: "Free Plan",
      id: "freeplan",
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
      buttonText: "Login",
    },
    {
      name: "Premium Plan",
      id: "premiumplan",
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
      buttonText: "Browse Membership Plans",
    },
  ];

  return (
    <div className="flex flex-col gap-4 items-center py-10 px-[var(--padding-mb)]">
      <h2 className="text-2xl md:text-[32px] leading-12 font-semibold text-primary-foreground">
        Tailored Membership Plans
      </h2>
      {/* Plans */}
      {isMobile ? (
        <Tabs defaultValue="premiumplan" className="w-full items-center">
          <TabsList className="bg-transparent flex gap-5 w-full h-full max-sm:max-h-[33px] sm:max-w-[529px] sm:max-h-[62px]">
            <TabsTrigger
              value="freeplan"
              className="text-sm sm:text-[22px] font-medium  text-[#405765] data-[state=active]:text-[#5A7BFF] data-[state=active]:border-[#5A7BFF] p-0 py-2 pt-3 rounded-lg bg-transparent cursor-pointer"
            >
              Free Plan
            </TabsTrigger>
            <TabsTrigger
              value="premiumplan"
              className="text-sm sm:text-[22px] font-medium  text-[#405765] data-[state=active]:text-[#5A7BFF] data-[state=active]:border-[#5A7BFF] p-0 py-2 pt-3 rounded-lg bg-transparent cursor-pointer"
            >
              Premium Plan
            </TabsTrigger>
          </TabsList>
          <Card className="w-full mt-6 p-0 shadow-none md:shadow-md md:border-[#D5D5D587]/53">
            <CardContent className="flex flex-col gap-4 px-6 py-8">
              {plans.map(({ buttonText, features, name, id }, index) => (
                <TabsContent
                  key={name}
                  value={`${id}`}
                  className="flex flex-col gap-8 w-full"
                >
                  {/* features */}
                  <div className="flex flex-col gap-3">
                    {features.map((feature) => (
                      <p
                        key={feature.name}
                        className={`flex gap-4 text-[15px]  ${
                          feature.isActive
                            ? "text-primary-foreground"
                            : "text-[#8F8C8C]"
                        }`}
                      >
                        <feature.icon
                          className={`w-5 h-5 shrink-0 ${
                            feature.isActive ? "text-[#93C37D]" : ""
                          }`}
                        />
                        <span
                          dangerouslySetInnerHTML={{ __html: feature.name }}
                        />
                      </p>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    className={`w-full py-5 pt-6 text-[15px] font-semibold text-[#4F525A] rounded-lg cursor-pointer ${
                      index === 1
                        ? "bg-[#6382FE] text-white hover:bg-[#6382FE]/80 hover:text-white"
                        : ""
                    }`}
                    asChild
                  >
                    <Link href={"/membership"}>{buttonText}</Link>
                  </Button>
                </TabsContent>
              ))}
            </CardContent>
          </Card>
        </Tabs>
      ) : (
        <div className="flex flex-col md:flex-row gap-8 items-end ">
          {/* plans */}
          {plans.map(({ buttonText, features, name, id }, index) => (
            <Card
              key={name}
              className={`w-full h-auto max-w-[407px] p-0  ${
                id === "premiumplan" ? "border-2 border-[#6382FE] pt-2" : ""
              }`}
            >
              <CardContent
                className={`flex flex-col gap-4 px-7 py-8 ${
                  id === "premiumplan" ? "gap-6" : ""
                }`}
              >
                <div className="flex items-center ">
                  <h2 className=" w-full md:text-[28px] leading-7 font-semibold">
                    {name}
                  </h2>
                  <div
                    className={`w-11 bg-[#E4E4E4] ${
                      index === 1 ? "w-21 bg-[#FFD6EE]" : ""
                    } h-[6px]  rounded-[20px]`}
                  ></div>
                </div>
                {/* features */}
                <div
                  className={`flex flex-col gap-3 ${
                    id === "premiumplan" ? "gap-4" : ""
                  }`}
                >
                  {features.map((feature) => (
                    <p
                      key={feature.name}
                      className={`flex gap-4 text-lg  ${
                        feature.isActive
                          ? "text-primary-foreground"
                          : "text-[#8F8C8C]"
                      }`}
                    >
                      <feature.icon
                        className={`w-5 h-5 shrink-0 ${
                          feature.isActive ? "text-[#93C37D]" : ""
                        }`}
                      />
                      <span
                        dangerouslySetInnerHTML={{ __html: feature.name }}
                      />
                    </p>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className={`w-full py-5 pt-6 text-lg font-bold text-[#4F525A] rounded-lg cursor-pointer ${
                    id === "premiumplan"
                      ? "bg-[#6382FE] text-white hover:bg-[#6382FE]/80 hover:text-white border-0"
                      : ""
                  }`}
                  asChild
                >
                  <Link href={"/membership"}>{buttonText}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default MembershipPlan;
