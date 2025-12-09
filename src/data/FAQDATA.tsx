import Link from "next/link";

export const FAQDATA = [
  {
    name: "getting-started",
    path: "/faq/getting-started",
    title: "Getting Started",
    content: {
      heading: "Getting Started - Registering and Profile Creation",
      description: [
        "RISHTAPRIME PRIVATE LIMITED OR Primerishta.com is a leading provider of online matchmaking services, along with ancillary services, while delivering matchmaking services mainly to users in India, Canada, the USA, the UK & Australia etc Primerishta.com has connected families from around the world from diverse backgrounds, and communities, and achieved a milestone of connecting families.",
        "Primerishta.com brings you a plethora of services. We just don’t provide you with potential partners, we stick with you till you are sure of entering into a matrimonial alliance with your right companion. Every assigned matchmaker is dedicated towards making sure that you have an apt pool of potential partners based on your preferences.",
        "We don’t just cover demographic factors like age, income, social status, and physiological preferences, but also make sure that your potential partner comes from a like-minded background.",
      ],
      faqs: [
        {
          _id: 1,
          question: "How can I register on Primerishta.com?",
          answer: (
            <>
              All you need to do is, fill out the required information in the{" "}
              <Link href="#" className="text-blue-600">
                Registration Form
              </Link>{" "}
              as accurately as possible and click on the &apos;Submit&apos;
              button.
            </>
          ),
        },
        {
          _id: 2,
          question: "Can I register on behalf of a relative or a friend?",
          answer: (
            <>
              Yes, you can! In the{" "}
              <Link href="#" className="text-blue-600">
                Registration Form
              </Link>
              , you can specify your relationship with the person on whose
              behalf you are registering.
            </>
          ),
        },
        {
          _id: 3,
          question: "How much do I have to pay to register on Primerishta.com?",
          answer: "Registration on Primerishta.com Matrimonials is FREE.",
        },
        {
          _id: 4,
          question: "What are the benefits of registering on Primerishta.com?",
          answer: (
            <ul>
              <li>Profile Creation</li>
              <li>Shortlist and send interest</li>
              <li>View detail profile information of your prospect matches</li>
              <li>Get a personalized relationship manager</li>
              <li>Verified Profiles</li>
              <li>Screening Potential Matches</li>
              <li>Facilitating Meetings</li>
              <li>Communication</li>
              <li>Providing Feedback</li>
              <li>Get up to 2X more matches weekly.</li>
              <li>Get featured spotlight</li>
              <li>Guranteed Rishta</li>
            </ul>
          ),
        },
        {
          _id: 5,
          question:
            "How long does it take to register and create a Profile on Primerishta.com?",
          answer:
            "Registration and Profile creation on Primerishta.com can be completed in less than 9 minutes. In three easy steps, you can register with primerishta.com and create your Profile.",
        },
        {
          _id: 6,
          question:
            "The form seems to be a bit lengthy. Do I need to fill it entirely?",
          answer:
            "We understand that it may become tedious for you to fill in a long-form in one go. However, matrimonial decisions are important decisions and hence one should convey detailed information about oneself to Interested Members. The more information you provide about yourself the more likely you are to be contacted by other Members of Primerishta.com. So please take the time and effort to complete your Profile.",
        },
        {
          _id: 7,
          question:
            "While registering and creating a Profile, can I avoid providing information in the compulsory fields?",
          answer:
            "No. All the compulsory fields have to be filled in order to complete the registration and matrimonial Profile creation process. These compulsory fields provide essential information about you to other Members who view your Profile.",
        },
        {
          _id: 8,
          question:
            "Can I specify more than one email while registering with Primerishta.com?",
          answer:
            "No. You may specify only one email while registering. You can however change your email address later if you wish.",
        },
        {
          _id: 9,
          question:
            "My Religion/Caste/Mother tongue/Profession is not listed in the Registration form. What should I do?",
          answer:
            "Primerishta.com has tried to be as comprehensive as possible while creating the many lists being used in the Registration form. However, it is possible that your particular religion/caste, mother tongue, education, profession, etc may not be represented here. In such a case we request that you use the 'Other' option provided to you. Also, you can send an email to info@primerishta.com clearly listing the new addition you would like us to make to the Registration Form. While we do not guarantee that your suggestion will be Accepted, we will try our best to ensure that it does.",
        },
        {
          _id: 10,
          question:
            "The registration form requires information about my time of birth and city of birth. What do I do if I am not sure of these details?",
          answer:
            "These details are usually of Interest for matching horoscopes. You may leave these details blank if you are not sure of answers to these questions. However, we recommend that you try and find these answers and enter them later. This information will be useful in generating automatic horoscopes for better matrimonial matches.",
        },
        {
          _id: 11,
          question: "What is a Profile ID? Is it important?",
          answer:
            "A Profile ID is automatically generated by Primerishta.com and uniquely identifies your Profile on Primerishta.com. Every Member of Primerishta.com has a unique Profile ID. Other Members can also search for your Profile using the Profile ID search feature.",
        },
        {
          _id: 12,
          question:
            "Are there any specific DOs and DON'Ts while creating a matchmaking Profile on Primerishta.com?",
          answer:
            "Do not use your Profile to display your contact details. Do not make commercial use of it and do not include content that is vulgar, pornographic, or racist. See our terms of use/service agreement for more details of what type of content is prohibited on Primerishta.com. Be as detailed as possible while creating your Profile. After your Profile is activated, be sure to fill in the Partner Profile and also to upload a photograph. The more information you add, the more your chances of finding a partner.",
        },
        {
          _id: 13,
          question:
            "While registering, I got an error message that says that my email is already registered with Primerishta.com and that I must specify another email. Why does this happen?",
          answer:
            "Every Profile posted on Primerishta.com is associated with only one unique email. You may have received this error message because you or someone else has already posted a Profile using this email. If you think your email is being used by someone else, please send us an email from the address that is under contention and let us know.",
        },
        {
          _id: 14,
          question: "Why should I set my Partner Preferences?",
          answer:
            "Setting your Partner Preferences tells us more about the kind of partner you are looking for and helps Primerishta.com suggest better matching Profiles for you. Also, your Preferences help other Members decide whether you be interested if they were to contact you.",
        },
        {
          _id: 15,
          question: "Where are we located?",
          answer: `RishtaPrime Private Limited, the parent company of Primerishta.com, takes pride in being a global platform with a strong presence in the realm of matrimonial services. While our headquarters are located in India, we have extended our reach far beyond its borders to serve individuals of diverse backgrounds and communities across the world. We understand the importance of finding a suitable life partner within one's own community, and that's why we have established our presence mainly in countries like Canada, the USA, the UK, and Australia.
                Our commitment to helping you find the perfect match knows no geographical boundaries. We have dedicated teams and representatives for these countries who are well-versed in the local culture and are here to assist you in your quest for a life partner within your community. Whether you're looking for local profiles or seeking a partner from your homeland, Primerishta.com is the platform that bridges the gap.
                Our extensive database includes a wide range of profiles from various communities, ensuring that you have a multitude of options to choose from. We believe that love knows no borders, and our global representation reflects our dedication to making the search for your life partner as seamless and convenient as possible.
                Rest assured, no matter where you are in the world, Primerishta.com is here to connect you with potential life partners who share your values, culture, and aspirations. Your journey to finding a suitable life partner begins with us, and we are here to support you every step of the way.
                    `,
        },
        {
          _id: 16,
          question: "Disclaimer",
          answer: `Disclaimer:
              Primerishta.com serves clients in multiple countries to facilitate convenient communication. To streamline contact with us, we provide virtual phone numbers tailored for each specific region. Please note that Primerishta represents clients in the following countries: Canada, The USA, The UK, and Australia.
              These virtual numbers are provided solely for the purpose of enhancing accessibility and expediting communication with our team. They do not imply a physical presence or a physical office in each respective country.
              While we strive to provide efficient service through these virtual numbers, all communication with Primerishta will be conducted online or through remote channels. Primerishta.com does not maintain physical offices or branches in the above-mentioned countries.
              For any inquiries or assistance, please feel free to contact us using the virtual phone number corresponding to your region. We look forward to assisting you in the best way possible.
              Thank you for choosing Primerishta.com as your preferred service provider.
              `,
        },
      ],
    },
  },
  {
    name: "login",
    path: "/faq/login",
    title: "Login / Password",
    content: {
      heading: "Login & Password",
      description: [],
      faqs: [
        {
          _id: 1,
          question: "Will I get Login ID password after Registering",
          answers: [
            {
              _id: 1,
              answer:
                "Matrimonial websites are designed to help people find a suitable partner for marriage. However, these platforms are not immune to potential privacy issues. One common practice in matrimonial websites should be to avoid providing login IDs and passwords to protect users' privacy.",
            },
            {
              _id: 2,
              answer:
                "Sharing login IDs and passwords can pose a significant threat to the privacy and security of users' personal information. It can expose their personal information, such as contact details, photos, and other sensitive information, to unauthorized access or misuse.",
            },
            {
              _id: 3,
              answer:
                "Moreover, we have strict privacy policies and security measures in place to ensure that user data remains safe and secure. By not providing login IDs and passwords, users can help ensure that their information remains private and protected from potential threats.",
            },
            {
              _id: 4,
              answer:
                "In summary, avoiding the sharing of login IDs and passwords in Primerishta.com is an essential measure to safeguard users' privacy and security. It is always best to follow the platform's privacy policy and security guidelines to ensure a secure and positive user experience.",
            },
          ],
        },
      ],
    },
  },
  {
    name: "profile-management",
    path: "/faq/profile-management",
    title: "Profile Management",
    content: {
      heading: "Profile Management",
      description: [],
      faqs: [
        {
          _id: 1,
          question: "How can I create a new Profile on Primerishta.com?",
          answers: [
            {
              _id: 1,
              answer: (
                <ul>
                  <li>Go to the Primerishta.com website.</li>
                  <li>
                    Click on the &quot;Register&quot; or &quot;Sign up&quot;
                    button on the top right corner of the homepage.
                  </li>
                  <li>
                    You will be directed to a registration form where you need
                    to fill in your basic details such as name, email address,
                    gender, and date of birth etc.
                  </li>
                  <li>Click on the &quot;Submit&quot; button.</li>
                </ul>
              ),
            },
          ],
        },
        {
          _id: 2,
          question:
            "What are the mandatory fields to be filled while creating a profile on Primerishta.com?",
          answers: [
            {
              _id: 2,
              answer:
                "All the fields marked as * are mandatory until you fill those details you wont be able to submit form.",
            },
          ],
        },
        {
          _id: 3,
          question:
            "Can I edit my profile information after creating the account?",
          answers: [
            {
              _id: 3,
              answer:
                "Yes, you can edit your profile information anytime after creating the account. Just ask your matchmaker to send you profile update link and you can update all the details plus photos live in your profile.",
            },
          ],
        },
        {
          _id: 4,
          question:
            "Can I create multiple profiles on Primerishta.com using the same email address?",
          answers: [
            {
              _id: 4,
              answer:
                "No, you cannot create multiple profiles on Primerishta.com using the same email address. Each email address can be used to create only one profile on the website.",
            },
          ],
        },
        {
          _id: 5,
          question:
            "Do I need to pay any fee to create a profile on Primerishta.com?",
          answers: [
            {
              _id: 5,
              answer:
                "No, creating a profile on Primerishta.com is completely free of cost. However, you may need to pay a subscription fee to access premium features and services on the website.",
            },
          ],
        },
        {
          _id: 6,
          question: "Can I delete my profile on Primerishta.com?",
          answers: [
            {
              _id: 6,
              answer:
                "Yes, you can delete your profile on Primerishta.com anytime you wish. Just simply write email to your matchmaker keeping info@primerishta.com in CC and don't forget to mention reason for profile deletion you profile will be deleted in 48 hrs.",
            },
          ],
        },
        {
          _id: 7,
          question: "Can I selectively hide my Profile from only some Members?",
          answers: [
            {
              _id: 7,
              answer:
                "Primerishta.com works on a principle of privacy is every person right we don't share your profile with anyone without your consent or approval adding on we don't publish your website on any website or social media platform.",
            },
            {
              _id: 8,
              answer:
                "So in summary your profile stays hidden by default until you want someone else to see.",
            },
          ],
        },
      ],
    },
  },
  {
    name: "photographs",
    path: "/faq/photographs",
    title: "Photographs",
    content: {
      heading: "Photographs",
      description: [],
      faqs: [
        {
          _id: 1,
          question:
            "Do I need to upload a photograph while creating a profile on Primerishta.com?",
          answers: [
            {
              _id: 1,
              answer:
                "While it is not mandatory to upload a photograph while creating a profile on Primerishta.com, it is recommended. Profiles with photographs receive more attention and interest from other users on the website, increasing the chances of finding a compatible match.",
            },
          ],
        },
        {
          _id: 2,
          question:
            "What are the specifications for uploading a photograph on Primerishta.com?",
          answers: [
            {
              _id: 2,
              answer:
                "The photograph you upload on Primerishta.com should be in JPEG or PNG format and should not exceed 10 MB in size. It should be a clear, recent photograph that represents you accurately.",
            },
          ],
        },
        {
          _id: 3,
          question: "Can I upload more than one photograph on my profile?",
          answers: [
            {
              _id: 3,
              answer:
                "Yes, you can upload more than one photograph on your profile. You can upload up to six photographs on your Primerishta.com profile.",
            },
          ],
        },
        {
          _id: 4,
          question:
            "Are there any guidelines for the type of photograph I can upload on Primerishta.com?",
          answers: [
            {
              _id: 4,
              answer:
                "Yes, there are guidelines for the type of photograph you can upload on Primerishta.com. The photograph should be clear and of good quality. It should show your face clearly and should not be blurry or distorted. The photograph should not include any obscene, offensive, or copyrighted material.",
            },
          ],
        },
        {
          _id: 5,
          question:
            "Can I edit or remove my photograph from my Primerishta.com profile?",
          answers: [
            {
              _id: 5,
              answer:
                "Yes, you can edit or remove your photograph from your Primerishta.com profile anytime you wish. Simply write email to your matchmaker and mention the reason of deleting or editing photo it will be done in 24hrs and you will receive confirmation with your profile link so you can have a look how your profile looks after changes.",
            },
          ],
        },
        {
          _id: 6,
          question:
            "How important is a photograph in finding a match on Primerishta.com?",
          answers: [
            {
              _id: 5,
              answer:
                "A photograph is an essential aspect of finding a match on Primerishta.com. Profiles with photographs receive more attention and interest from other users on the website, increasing the chances of finding a compatible match. A clear and recent photograph that represents you accurately can make a significant impact on your profile's visibility and success in finding a suitable match.",
            },
          ],
        },
      ],
    },
  },
  {
    title: "Personalized Services",
    path: "/faq/seraching-profiles",
    name: "seraching-profiles",
    content: {
      heading: "Searching and Matching Profiles",
      description: [],
      faqs: [
        {
          _id: 1,
          question: "What is a personalized matchmaker on Primerishta.com?",
          answers: [
            {
              _id: 1,
              answer:
                "The personalized matchmaker on Primerishta.com is a feature that helps you find matches that meet your specific preferences and criteria. It uses advanced algorithms and machine learning to analyze your profile information and suggest compatible matches based on your personal preferences, such as age, education, occupation, and location.",
            },
          ],
        },
        {
          _id: 2,
          question:
            "How does the personalized matchmaker on Primerishta.com work?",
          answers: [
            {
              _id: 2,
              answer:
                "The personalized matchmaker on Primerishta.com uses a complex algorithm to analyze your profile information, preferences, and search history to suggest compatible matches. It considers factors such as age, location, religion, education, and lifestyle to recommend potential matches that best match your preferences.",
            },
          ],
        },
        {
          _id: 3,
          question:
            "How accurate are the matches suggested by the personalized matchmaker on Primerishta.com?",
          answers: [
            {
              _id: 3,
              answer:
                "The accuracy of the matches suggested by the personalized matchmaker on Primerishta.com depends on the information you provide in your profile and the preferences and criteria you set. The more detailed and accurate your profile information and preferences are, the more accurate the suggested matches will be.",
            },
          ],
        },
        {
          _id: 4,
          question:
            "How does the personalized matchmaker differ from the regular search feature on Primerishta.com?",
          answers: [
            {
              _id: 4,
              answer:
                "The personalized matchmaker on Primerishta.com differs from the regular search feature in that it suggests matches based on your personal preferences and criteria, while the regular search feature allows you to search for matches using specific filters and criteria that you select.",
            },
          ],
        },
        {
          _id: 5,
          question:
            "How can I use the personalized matchmaker on Primerishta.com?",
          answers: [
            {
              _id: 5,
              answer:
                "To use the personalized matchmaker on Primerishta.com, simply complete your profile and set your preferences. The matchmaker will then provide you with a list of compatible matches based on your preferences and profile information.",
            },
          ],
        },
        {
          _id: 6,
          question:
            "Is there an additional fee to use the personalized matchmaker on Primerishta.com?",
          answers: [
            {
              _id: 6,
              answer:
                "Yes, there is membership fee to use the personalized matchmaker on Primerishta.com. The service is available to all users who sign up for matchmaking services.",
            },
          ],
        },
      ],
    },
  },
  {
    title: "Contacting Members",
    path: "/faq/contacting-members",
    name: " ",
    content: {
      heading: "Contacting & responding to Members on Prime Rishta",
      description: [],
      faqs: [
        {
          _id: 1,
          question: "How can I contact members on Primerishta.com?",
          answers: [
            {
              _id: 1,
              answer:
                "You can contact members on Primerishta.com after we receive consent from both the families this helps us to save a lot of time of yours, other families and ours.",
            },
            {
              _id: 2,
              answer:
                "Because here you will be connected to only those families where your preferences are meeting with each other.",
            },
          ],
        },
        {
          _id: 2,
          question:
            "Is it necessary to have a paid membership to contact members on Primerishta.com?",
          answers: [
            {
              _id: 2,
              answer:
                "Yes, you need to have a paid membership to contact members on Primerishta.com. Free members can express interest in a profile, but they cannot send messages or initiate chats. Paid members have full access to all communication features of this service.",
            },
          ],
        },
        {
          _id: 3,
          question:
            "How can I increase my chances of getting a response when I contact a member on Primerishta.com?",
          answers: [
            {
              _id: 3,
              answer:
                "You can increase your chances of getting a response when you contact a member on Primerishta.com by personalizing your message and showing genuine interest in their profile. It is also essential to be respectful and courteous in your communication.",
            },
          ],
        },
        {
          _id: 4,
          question:
            "Can I block or report a member if I receive inappropriate messages from them on Primerishta.com?",
          answers: [
            {
              _id: 4,
              answer:
                "Yes, you can block or report a member if you receive inappropriate messages from them on Primerishta.com. The website has a robust safety and security policy to ensure a safe and secure environment for all users.",
            },
          ],
        },
      ],
    },
  },
  {
    name: "block-report",
    path: "/faq/block-report",
    title: "Block and Report Misuse",
    content: {
      heading: "Block and Report Misuse",
      description: [],
      faqs: [
        {
          _id: 1,
          question: "What happens when I report misuse on Primerishta.com?",
          answers: [
            {
              _id: 1,
              answer:
                "When you report misuse on Primerishta.com, the customer support team will review the complaint and take appropriate action to resolve the issue. This may include warning or suspending the user, removing their profile, or even involving the authorities in severe cases.",
            },
          ],
        },
        {
          _id: 2,
          question: "How can I report misuse on Primerishta.com?",
          answers: [
            {
              _id: 2,
              answer:
                "To report misuse on Primerishta.com, contact the customer support team through the website or email at info@primerishta.com.",
            },
          ],
        },
        {
          _id: 3,
          question:
            "What are the types of misuse that I can report on Primerishta.com?",
          answers: [
            {
              _id: 3,
              answer:
                "You can report various types of misuse on Primerishta.com, including fake profiles, offensive or abusive behavior, harassment, spamming, and fraudulent activities.",
            },
          ],
        },
        {
          _id: 4,
          question: "What is block and report misuse?",
          answers: [
            {
              _id: 4,
              answer:
                "Block and report misuse refers to situations where individuals misuse the blocking and reporting features on various online platforms to harass or silence others, instead of using them for their intended purpose of protecting themselves from abusive or inappropriate behavior.",
            },
          ],
        },
      ],
    },
  },
  {
    name: "memberships",
    path: "/faq/memberships",
    title: "Memberships",
    content: {
      heading: "Memberships on Prime Rishta",
      description: [],
      faqs: [],
    },
  },
  {
    name: "payment-options",
    path: "/faq/payment-options",
    title: "Payment Options",
    content: {
      heading: "Payment Options",
      description: [],
      faqs: [
        {
          _id: 1,
          question:
            "What payment options are available for our matrimonial services?",
          answers: [
            {
              _id: 1,
              answer:
                "We offer multiple payment options for our customers' convenience. You can pay for our services using credit/debit cards, net banking, UPI, mobile wallets, and bank transfers.",
            },
          ],
        },
        {
          _id: 2,
          question: "Is it safe to make payments online?",
          answers: [
            {
              _id: 2,
              answer:
                "Yes, we take the security of our customers' payments very seriously. We use SSL encryption to protect your sensitive information during online transactions. All our payment gateways are PCI-DSS compliant.",
            },
          ],
        },
        {
          _id: 3,
          question: "Can I pay for your services in installments?",
          answers: [
            {
              _id: 3,
              answer:
                "We do not offer installment payment options for our matrimonial services. You will have to pay the full amount upfront to avail of our services.",
            },
          ],
        },
        {
          _id: 4,
          question:
            "What happens if I make a payment but my services are not rendered?",
          answers: [
            {
              _id: 4,
              answer:
                "In the unlikely event that we are unable to provide our services after you have made a payment, we will initiate a refund within 3-5 business days. Please refer to our refund policy for more information.",
            },
          ],
        },
        {
          _id: 5,
          question: "Are there any hidden charges that I need to be aware of?",
          answers: [
            {
              _id: 5,
              answer:
                "No, we do not have any hidden charges. The price you see on our website or brochure is the final price that you will have to pay for our services.",
            },
          ],
        },
        {
          _id: 6,
          question: "Can I get a discount on your services?",
          answers: [
            {
              _id: 6,
              answer:
                "We offer promotional discounts from time to time. Please check our website or contact our customer support team to know more about ongoing promotions.",
            },
          ],
        },
        {
          _id: 7,
          question:
            "Do you offer any cashback or reward points for making payments?",
          answers: [
            {
              _id: 7,
              answer:
                "We do not have a cashback or reward points program for our customers at the moment. However, we may introduce such programs in the future.",
            },
          ],
        },
        {
          _id: 8,
          question: "Can I pay for your services in any currency?",
          answers: [
            {
              _id: 8,
              answer:
                "Yes, you can make payment in any local currency we support more than 100+ currency.",
            },
          ],
        },
        {
          _id: 9,
          question: "Can I cancel my payment and get a refund?",
          answers: [
            {
              _id: 9,
              answer:
                "Yes, you can cancel your payment and get a refund if you have not availed of our services yet. Please refer to our refund policy for more information.",
            },
          ],
        },
      ],
    },
  },
  {
    name: "primerishta-alert",
    path: "/faq/primerishta-alert",
    title: "Primerishta Alerts",
    content: {
      heading: "Prime Rishta Alerts",
      description: [],
      faqs: [
        {
          _id: 1,
          question: "What are Prime Rishta Alerts?",
          answers: [
            {
              _id: 1,
              answer:
                "Prime Rishta Alerts are notifications or updates regarding potential matches or rishtas that are available for a user on a matrimonial website or app.",
            },
          ],
        },
        {
          _id: 2,
          question: "How do I sign up for Prime Rishta Alerts?",
          answers: [
            {
              _id: 2,
              answer:
                "To sign up for Prime Rishta Alerts, you will need to create an account on a matrimonial website or app that offers this service. Once you have created an account, you can enable Prime Rishta Alerts by going to the settings section and selecting the option to receive alerts.",
            },
          ],
        },
        {
          _id: 3,
          question:
            "What kind of information will I receive in Prime Rishta Alerts?",
          answers: [
            {
              _id: 3,
              answer:
                "Prime Rishta Alerts may include information about potential matches, such as their age, location, profession, education, and other relevant details. The alerts may also include a link to the complete profile of the person, allowing you to view their photos and more detailed information.",
            },
          ],
        },
        {
          _id: 4,
          question: "How frequently will I receive Prime Rishta Alerts?",
          answers: [
            {
              _id: 4,
              answer:
                "The frequency of Prime Rishta Alerts depends on the settings you choose. We offer weekly alerts orelse as soon as a new potential match becomes available.",
            },
          ],
        },
      ],
    },
  },
  {
    title: "Technical Issues",
    path: "/faq/technical-issues",
    name: "technical-issues",
    content: {
      heading: "Technical issues",
      description: [],
      faqs: [],
    },
  },
  {
    title: "Be Safe Online",
    path: "/faq/be-safe",
    name: "be-safe",
    content: {
      heading: "Be Safe Online",
      description: [],
      faqs: [
        {
          _id: 1,
          question: "Why is online safety important for our clients?",
          answers: [
            {
              _id: 1,
              answer:
                "Online safety is important for everyone, especially those seeking relationships online. By practicing safe online habits, clients can protect their personal information, prevent identity theft, avoid scams, and avoid potentially dangerous situations.",
            },
          ],
        },
      ],
    },
  },
  {
    name: "grievance-redressal",
    path: "/faq/grievance-redressal",
    title: "Grievance Redressal",
    content: {
      heading: "Grievance Redressal",
      description: [],
      faqs: [
        {
          _id: 1,
          question: "What is grievance redressal?",
          answers: [
            {
              _id: 1,
              answer:
                "Grievance redressal is the process of addressing complaints and concerns raised by clients regarding our services or interactions with other clients.",
            },
          ],
        },
        {
          _id: 2,
          question: "What types of grievances can clients raise?",
          answers: [
            {
              _id: 2,
              answer:
                "Clients can raise grievances related to any aspect of our services, including but not limited to:",
            },
            {
              _id: 3,
              answer: (
                <ul>
                  <li>Quality of matches</li>
                  <li>Privacy concerns</li>
                  <li>Misconduct by other clients</li>
                  <li>Billing or payment issues</li>
                  <li>Technical issues with the website or app</li>
                </ul>
              ),
            },
          ],
        },
        {
          _id: 3,
          question: "How can clients raise a grievance?",
          answers: [
            {
              _id: 4,
              answer:
                "Clients can raise a grievance by contacting our customer service team through email, phone, or chat. They can also submit a complaint through our website at Info@primerishta.com.",
            },
          ],
        },
        {
          _id: 4,
          question: "How are grievances addressed?",
          answers: [
            {
              _id: 5,
              answer:
                "Grievances are addressed through a formal process that includes:",
            },
            {
              _id: 6,
              answer: (
                <ul>
                  <li>Acknowledgement of the complaint</li>
                  <li>Investigation of the issue</li>
                  <li>Determination of the appropriate course of action</li>
                  <li>Communication of the outcome to the client</li>
                </ul>
              ),
            },
          ],
        },
        {
          _id: 5,
          question: "How long does the grievance redressal process take?",
          answers: [
            {
              _id: 7,
              answer:
                "The length of the grievance redressal process can vary depending on the nature of the complaint and the complexity of the investigation. However, we strive to address all grievances as quickly as possible and keep clients informed throughout the process.",
            },
          ],
        },
        {
          _id: 6,
          question:
            "What happens if a client is not satisfied with the outcome of the grievance redressal process?",
          answers: [
            {
              _id: 8,
              answer:
                "If a client is not satisfied with the outcome of the grievance redressal process, they can request a review of the decision by our senior management team. If the issue remains unresolved, the client may be able to seek resolution through legal channels.",
            },
          ],
        },
        {
          _id: 7,
          question:
            "Does your company have a policy on confidentiality and privacy in the grievance redressal process?",
          answers: [
            {
              _id: 9,
              answer:
                "Yes, we take confidentiality and privacy very seriously in the grievance redressal process. We ensure that all complaints and investigations are kept confidential and that only authorized personnel have access to the information. We also comply with all applicable privacy laws and regulations.",
            },
          ],
        },
        {
          _id: 8,
          question:
            "Can clients provide feedback on the grievance redressal process?",
          answers: [
            {
              _id: 10,
              answer:
                "Yes, we welcome feedback from clients on the grievance redressal process and use it to improve our services. Clients can provide feedback through our website or app, or by contacting our customer service team directly.",
            },
          ],
        },
      ],
    },
  },
];
