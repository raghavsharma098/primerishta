import FAQs, { FaqType } from "@/components/FAQs";
import { Metadata } from "next";
// import Link from "next/link";

export const metadata: Metadata = {
  title: "User Service Terms - PrimeRishta",
  description:
    "Review the user terms that guide how PrimeRishta provides its matchmaking services and platform experience.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/service-agreement`,
  },
};

const ServiceAgreement = () => {
  const faqData: FaqType[] = [
    {
      _id: 1,
      question: "Eligibility",

      answer: `<b>Age:</b> You must be at least 18 years old or the legal age of majority in your jurisdiction to use the Website and our services.

      <b>Geographic Limitations:</b> The services provided by Primerishta are primarily intended for individuals residing in Canada, the United States of America, the United Kingdom, Australia,New zealand and India. If you access the Website from outside these countries, you do so at your own risk and are responsible for complying with any applicable local laws.`,
    },
    {
      _id: 2,
      question: "Registration and User Account",
      answer: `
              <b>Account Creation:</b> In order to use certain features of the Website and our services, you must create a user account. You agree to provide accurate, current, and complete information during the registration process and to update this information promptly if it changes

              <b>Account Security:</b> You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must immediately notify us of any unauthorized use of your account or any other breach of security.

              <b>Account Termination:</b> We reserve the right to suspend or terminate your account, in our sole discretion, if we believe you have violated any provisions of this Agreement or engaged in any fraudulent, abusive, or illegal activities
            `,
    },
    {
      _id: 3,
      question: "User Obligations",

      answer: `<b>Compliance with Laws:</b> You agree to comply with all applicable laws, regulations, and third-party rights while using the Website and our services.

      <b>User Conduct:</b> You must not engage in any conduct that is harmful, offensive, defamatory, or otherwise objectionable, including but not limited to harassment, stalking, or impersonation of others. <b>Prohibited Content:</b> You are prohibited from posting or transmitting any content that is unlawful, obscene, explicit, racist, hateful, or infringes upon the intellectual property rights of others. <b>Account Usage:</b> Your account is for personal use only, and you must not share your account credentials with others or allow others to use your account.
      
      <b>Verification:</b> Primerishta may, at its discretion, request additional information or documents to verify your identity or the information provided in your account. Failure to comply with verification requests may result in the suspension or termination of your account.
            `,
    },
    {
      _id: 4,
      question: "User Content",
      answer: `<b>Ownership:</b> You retain ownership of any content that you submit, post, or display on the Website (&quot;User Content&quot;). However, by uploading User Content, you grant Primerishta a worldwide, non-exclusive, royalty-free, sublicensable, and transferable license to use, reproduce, modify, adapt, publish, translate, distribute, and display such User Content in connection with the provision of our services.

          <b>Responsibility:</b> You are solely responsible for the accuracy, legality, and reliability of your User Content. Primerishta does not endorse or guarantee the accuracy, completeness, or usefulness of any User Content.

          <b>Prohibited User Content:</b> You must not upload or post any User Content that violates any laws or infringes upon the rights of others, including but not limited to copyrights, trademarks, privacy rights, or any other proprietary rights.
            `,
    },
    {
      _id: 5,
      question: "Intellectual Property Rights",
      answer: `<b>Website and Content:</b> All intellectual property rights in the Website, including but not limited to copyrights, trademarks, and patents, are owned by Primerishta or its licensors. You may not copy, modify, distribute, or reproduce any part of the Website or its content without prior written permission from Primerishta.

          <b>User Content:</b> By posting User Content on the Website, you represent and warrant that you have the necessary rights to grant the license described in Section 4.1 and that the use of your User Content does not infringe upon any third-party rights.

          <b>Success stories:</b> By submitting your success story, you hereby expressly authorize Shaadi.com to use, publish and display your photographs and testimony on the Site.
            `,
    },
    {
      _id: 6,
      question: "Privacy",

      answer: `Your privacy is important to us. Please refer to our <a href="/privacy-policy" class="text-[#6181FE]"> Privacy Policy </a>, which forms an integral part of this Agreement, to understand how we collect, use, and disclose your personal information.
            `,
    },
    {
      _id: 7,
      question: "Disclaimers and Limitation of Liability",
      answer: `Use of the Website and our services is at your own risk. Primerishta does not guarantee the accuracy, reliability, or completeness of any information or content provided on the Website.
            Primerishta is not responsible for any interactions or relationships that may occur between users of the Website. Users are solely responsible for their interactions and any consequences arising from them.
            Primerishta does not endorse, guarantee, or warrant any individual's background, character, or qualifications. Users are advised to exercise caution and conduct their own due diligence before entering into any relationship or agreement with other users.
            Primerishta is not liable for any direct, indirect, incidental, consequential, or punitive damages arising out of or related to your use of the Website or our services.
            Some jurisdictions do not allow the exclusion of certain warranties or the limitation or exclusion of liability for certain types of damages. Therefore, the above disclaimers and limitations may not apply to you in their entirety.
            `,
    },
    {
      _id: 8,
      question: "Modifications and Termination",
      answer: `Primerishta reserves the right to modify, suspend, or terminate the Website or our services, in whole or in part, at any time without prior notice. We may also modify this Agreement at our discretion, and any such modifications will be effective immediately upon posting on the Website.
            You may terminate your membership at any time, for any reason, by deleting your profile from the Site or writing to Primerishta.com. In the event you terminate your membership, you will not be entitled to a refund of any unutilized subscription fees, if any, paid by you, except where otherwise guaranteed in writing.
            In the event of business discontinuity, the Company shall refund 50% of the unused membership fees paid by you.
            `,
    },
    {
      _id: 9,
      question: "Governing Law and Dispute Resolution",
      answer:
        "This Agreement shall be governed by and construed in accordance with the laws of the jurisdiction in which you reside. Any disputes arising out of or relating to this Agreement shall be subject to the exclusive jurisdiction of the courts in that jurisdiction.",
    },
    {
      _id: 10,
      question: "Miscellaneous",
      answer: `<b>Entire Agreement:</b> This Agreement constitutes the entire agreement between you and Primerishta regarding the subject matter herein and supersedes any prior or contemporaneous agreements, communications, or understandings.

              <b>Severability:</b> If any provision of this Agreement is deemed invalid or unenforceable, that provision will be construed in a manner consistent with applicable laws to reflect the original intent, and the remaining provisions shall remain in full force and effect.

              <b>Waiver:</b> The failure of Primerishta to enforce any right or provision of this Agreement shall not be deemed a waiver of such right or provision.
              `,
    },
    {
      _id: 11,
      question: "Refund Policy",
      answer: `For refund policy information please refer the link <a href="/refund-policy" class="text-[#6181FE]"> REFUND & CANCELLATION POLICY</a>`,
    },
    {
      _id: 12,
      question: "Contact Us",
      answer: `If you have any questions about this Terms of Use/ Service Aggrement , the practices of this site, or your dealings with this Website, please <a href="#" class="text-[#6181FE]">email us</a> or contact us at <a href="#" class="text-[#6181FE]">Primerishta.com</a>.`,
    },
  ];

  return (
    <section className="flex flex-col gap-4 py-11 px-[var(--padding-mb)] md:px-40">
      <div className="w-full flex flex-col gap-2 items-center text-center text-popover-foreground ">
        <h1 className="text-2xl md:text-[32px] font-semibold ">
          Terms of Use / Service Agreement
        </h1>
        <p className="text-lg md:text-xl font-medium">
          Last updated: 2023-05-20
        </p>
        <p className="mt-2 text-base md:text-lg max-w-[750px]">
          This Terms of Use / Service Agreement (the &quot;Agreement&quot;) sets
          forth the terms and conditions for using the matrimonial website
          primerishta.com (the &quot;Website&quot;) and the services offered by
          Primerishta (&quot;Primerishta,&quot; &quot;we,&quot; &quot;us,&quot;
          or &quot;our&quot;). By accessing the Website and using our services,
          you agree to comply with and be bound by this Agreement. If you do not
          agree with any part of this Agreement, you must not use the Website or
          our services.
        </p>
        <p className="mt-2 text-base md:text-lg max-w-[750px]">
          Primerishta.com is an advertising platform providing targeted
          advertising services for matchmaking alliances and replaces the
          traditional newspaper classified. The Site is for the personal use of
          individual members to advertise and promote their profiles for the
          purpose of finding relevant matches and cannot be used in connection
          with any commercial endeavors. The Site is a serious matchmaking
          platform to seek a life partner for marriage and is not for a casual
          dating site or escort services
        </p>
      </div>

      <FAQs
        faqs={faqData}
        showMoreOption={false}
        showTitle={false}
        className="px-0 py-0 mt-14"
      />
    </section>
  );
};

export default ServiceAgreement;
