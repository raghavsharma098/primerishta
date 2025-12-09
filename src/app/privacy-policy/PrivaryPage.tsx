"use client";
import FAQs, { FaqType } from "@/components/FAQs";

const PrivacyPage = () => {
  const faqData: FaqType[] = [
    {
      _id: 1,
      question: "Information Collection",
      answer: `
      1.1 Personal Information: When you sign up for an account on Primerishta.com, we collect certain personal information such as your name, email address, contact number, date of birth, gender, and location. This information is necessary to create your profile and provide our services.

      1.2 Profile Information: To enhance your experience and increase the chances of finding a suitable match, you have the option to provide additional information on your profile, including your education, occupation, interests, and partner preferences. You have control over the information you choose to disclose on your profile.
      1.3 Usage Data: We may collect information about how you interact with our website, including your IP address, browser type, device information, pages visited, and the date and time of your visits. This information helps us improve our services and analyze user trends.
      `,
    },
    {
      _id: 2,
      question: "Information Use",
      answer: `
      2.1 Matchmaking Services: We use the information you provide to match you with potential partners based on your preferences and criteria. This includes sharing your profile with other registered users who match your preferences.
      2.2 Communication: We may use your contact information to send you notifications, updates, and relevant information regarding your account and potential matches. We may also facilitate communication between you and other users who express interest in your profile.
      2.3 Service Improvement: We analyze the usage data to understand user behavior, preferences, and trends. This helps us enhance our services, develop new features, and personalize your experience on our website.
      2.4 Legal Compliance: We may access and disclose your information if required by law, legal process, or governmental request, or as necessary to enforce our Terms of Service or protect our rights, property, or safety, or the rights, property, or safety of our users or others.
      `,
    },
    {
      _id: 3,
      question: "Information Sharing",
      answer: `
      3.1 With Registered Users: To provide our matchmaking services, we may share your profile information with other registered users who match your preferences. However, we do not disclose your personal contact information unless you choose to share it during communication with another user.
      3.2 Service Providers: We may engage trusted third-party service providers to assist us in delivering our services. These providers may have access to your personal information but are contractually obligated to maintain its confidentiality and security.
      3.3 Legal Requirements: We may disclose your information if required to comply with applicable laws, regulations, legal processes, or government requests.
      `,
    },
    {
      _id: 4,
      question: "Data Security",
      answer: `
      We take appropriate measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. We implement industry-standard security practices and regularly review our security procedures to ensure the safety of your data.
      `,
    },
    {
      _id: 5,
      question: "Cookies and Tracking Technologies",
      answer: `
      We use cookies and similar tracking technologies to enhance your experience on Primerishta.com. These technologies help us analyze user behavior, remember your preferences, and provide personalized content. You have the option to disable cookies through your browser settings, but please note that some features of our website may not function properly as a result.
      `,
    },
    {
      _id: 6,
      question: "Third-Party Links",

      answer:
        "Primerishta.com may contain links to third-party websites or services. We are not responsible for the privacy practices or content of these websites. We recommend reviewing the privacy policies of any third-party sites you visit through our platform.",
    },
    {
      _id: 7,
      question: "Children's Privacy",

      answer:
        "Your information, including Personal Data, may be transferred to – and maintained on – computers located outside of your state, province, country or other governmental jurisdiction where the data protection laws may differ from those of your jurisdiction.",
    },
    {
      _id: 8,
      question: "Contact Us",
      answer: `If you have any questions about this privacy statement, the practices of this site, or your dealings with this Website, please email us or contact us at <a href="#" class="text-[#6181FE]">Primerishta.com</a>.`,
    },
  ];

  return (
    <section className="flex flex-col gap-4 py-11 px-[var(--padding-mb)] md:px-40">
      <div className="w-full flex flex-col gap-2 items-center text-center text-popover-foreground ">
        <h1 className="text-2xl md:text-[32px] font-semibold">
          Privacy Policy
        </h1>
        <p className="text-lg md:text-xl font-medium">
          Effective date: 2023-05-20
        </p>
        <p className="mt-2 text-base md:text-lg max-w-[660px]">
          At Primerishta.com, we prioritize the privacy and security of our
          users&apos; personal information. This Privacy Policy outlines how we
          collect, use, and protect your data when you use our matrimonial
          website. By accessing or using Primerishta.com, you agree to the terms
          and practices described in this policy.
        </p>
      </div>

      <FAQs
        faqs={faqData}
        showMoreOption={false}
        showTitle={false}
        className="px-0 py-0 mt-6"
      />
    </section>
  );
};

export default PrivacyPage;
