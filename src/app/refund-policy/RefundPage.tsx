"use client";
import { ReactNode, useMemo, useState } from "react";
import Link from "next/link";
type RefundPolicyTopicType = {
  name: string;
  heading: string;
  description: Array<string | ReactNode>;
};

const RefundCancellationPolicy = () => {
  const [activeTopic, setActiveTopic] = useState<string>("membership-refund");

  const topics = useMemo<RefundPolicyTopicType[]>(
    () => [
      {
        name: "membership-refund",

        heading: "1. Membership Refunds",
        description: [
          "a. Free Membership: Primerishta.com offers a free membership plan that allows users to create profiles and browse through limited features. As this membership plan is free of charge, no refunds will be provided for any reason.",
          "b. Paid Membership: Primerishta.com offers various paid membership plans with additional features and benefits. If you have purchased a paid membership and wish to cancel it within the first 5 days of activation, you will be eligible for 100% refund of the membership fee.",
        ],
      },
      {
        name: "membership-cancellation",

        heading: "2. Cancellation of Paid Membership",
        description: [
          "a. Users can cancel their paid membership at any time by contacting our customer support team. Upon cancellation, the user's paid membership will be terminated, and the user will not be charged for any further recurring payments.",
          "b. If the cancellation request is received after the initial 5 days of the paid membership, no refund will be provided. However, the user will continue to have access to the paid features until the end of the current billing cycle.",
        ],
      },
      {
        name: "service-temination",

        heading: "3. Service Termination",
        description: [
          "a. Primerishta.com reserves the right to terminate or suspend a user's account or membership if the user violates our terms of service or engages in any fraudulent or malicious activities. In such cases, no refunds will be provided.",
        ],
      },
      {
        name: "service-quality",

        heading: "4. Quality of Service",
        description: [
          "a. Primerishta.com takes utmost care to ensure the accuracy and reliability of the information provided on the platform. However, we do not guarantee the authenticity or success of any matrimonial alliance or outcome. Therefore, no refunds will be provided based on the user's satisfaction with the matches or results obtained through the website.",
        ],
      },
      {
        name: "exceptional-circumstance",

        heading: "5. Exceptional Circumstances",
        description: [
          "a. In exceptional cases, where there is a genuine issue or technical error on our part that prevents the user from accessing the paid features or utilizing the services as intended, we will review such cases on an individual basis. If it is determined that Primerishta.com is at fault, a refund may be provided at our discretion.",
        ],
      },
      {
        name: "refund-process",

        heading: "6. Refund Process",
        description: [
          "a. To request a refund or cancellation of your paid membership, please contact our customer support team through the designated channels mentioned on our website. Provide your account details and the reason for the refund/cancellation request.",
          "b. Refunds, if applicable, will be processed within a reasonable timeframe, typically within 7-10 business days, using the original payment method used during the purchase.",
        ],
      },
      {
        name: "",

        heading: "",
        description: [
          "Please note that this refund/cancellation policy is subject to change without prior notice. It is advisable to review the policy periodically on our website for any updates or modifications.",
          <>
            If you have any questions about this Refund & cancellation Policy,
            the practices of this site, or your dealings with this Website,
            please{" "}
            <Link href="#" className="text-[#6181FE]">
              email us
            </Link>{" "}
            or contact us at{" "}
            <Link href={"#"} className="text-[#6181FE]">
              Primerishta.com
            </Link>
            .
          </>,
        ],
      },
    ],
    []
  );

  const handleCategoryChange = (item: RefundPolicyTopicType) => {
    setActiveTopic(item.name);
  };

  return (
    <section className="flex flex-col items-center gap-4 py-14 px-[var(--padding-mb)] md:px-20">
      <h1 className="text-2xl md:text-[32px] font-semibold text-primary-foreground">
        Refund/Cancellation policy
      </h1>
      <p className="text-base md:font-light max-w-[660px] text-center">
        At Primerishta.com, we strive to provide our users with the best
        possible experience in finding their life partners. We understand that
        circumstances may change or unforeseen situations may arise, which may
        require the need for refunds or cancellations. Therefore, we have
        established the following refund and cancellation policy
      </p>

      <div className="flex w-full mx-auto gap-4 md:gap-16 mt-10 md:mt-20">
        {/* Sidebar */}
        <aside className="w-min min-w-[100px] md:w-max max-w-[250px] ">
          <h3 className="text-sm md:text-lg font-medium">Topics</h3>
          <div className="text-wrap flex flex-col gap-4 mt-4">
            {topics.map((item) => (
              <a
                key={item.name}
                href={`#${item.name}`}
                onClick={() => handleCategoryChange(item)}
                className={`justify-start bg-transparent text-xs md:text-base font-medium px-0 shadow-none pt-2 text-[#6181FE] rounded-none hover:bg-transparent hover:text-[#444647] cursor-pointer flex-wrap ${
                  activeTopic === item.name
                    ? "text-[#444647] font-semibold"
                    : ""
                }`}
              >
                {item.heading}
              </a>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 space-y-8 max-md:mt-11">
          {topics.map(({ heading, name, description }) => (
            <div key={name} id={`${name}`} className="space-y-4 scroll-mt-24">
              <h2 className="text-sm md:text-xl font-medium">{heading}</h2>
              {description.map((des, sindx) => (
                <p
                  key={`${name}-${sindx}`}
                  className="text-xs md:text-base font-light "
                >
                  {des}
                </p>
              ))}
            </div>
          ))}
        </main>
      </div>
    </section>
  );
};

export default RefundCancellationPolicy;
