import Image from "next/image";
import React from "react";
import aicpa from "@/images/aicpa.png";
import norton from "@/images/norton-secure.jpg";
import pipeda from "@/images/pipeda.png";
import privacyShield from "@/images/privacy_shield.png";
import sslSecure from "@/images/ssl_secure.png";
import pngwing from "@/images/pngwing.png";
const Awards = () => {
  return (
    <div className="flex flex-col gap-8 items-center py-6 px-[var(--padding-mb)] md:px-21">
      <Image
        src="/pr_logo.png"
        alt=""
        width={249}
        height={88}
        className="object-cover object-center w-full h-full max-w-[249px] max-h-[88px]"
      />
      <p className="text-[#515151] max-w-[793px] text-center">
        At Primerishta, your privacy is our priority. We use trusted platforms
        certified with GDPR, EU-US Privacy Framework, PIPEDA, and SOC 2
        standards. These global certifications ensure your data is handled with
        the highest level of security, integrity, and confidentiality. Trust us
        for a safe and secure matchmaking experience.
      </p>
      <div className="flex max-md:flex-wrap md:flex-row max-md:gap-y-6 md:gap-10 justify-center items-center w-full">
        <div className="max-md:flex max-md:justify-center h-full w-1/2 md:max-w-52 md:max-h-31.5 ">
          <Image
            src={norton}
            alt="norto secured"
            height={126}
            width={209}
            className="object-cover object-center h-full w-full max-md:max-w-29 max-md:max-h-15"
          />
        </div>
        <div className="max-md:flex max-md:justify-center h-full w-1/2 md:max-w-35 md:max-h-31 max-md:order-2 ">
          <Image
            src={pngwing}
            alt="GDPR"
            width={140}
            height={124}
            className="object-cover object-center h-full w-full max-md:max-w-22 max-md:max-h-19.5"
          />
        </div>
        <div className="max-md:flex max-md:justify-center max-md:items-center  h-full w-1/2 md:max-w-37 md:max-h-20 max-md:order-4 ">
          <Image
            src={sslSecure}
            alt="SSL Secured"
            width={147}
            height={80}
            className="object-cover object-center h-full w-full max-md:max-w-25 max-md:max-h-13.5 "
          />
        </div>
        <div className="max-md:flex max-md:justify-center h-full w-1/2 md:max-w-35 md:max-h-35 max-md:order-3 ">
          <Image
            src={aicpa}
            alt="AICPA"
            width={140}
            height={140}
            className="object-cover object-center h-full w-full max-md:max-w-20 max-md:max-h-20"
          />
        </div>
        <div className="max-md:flex max-md:justify-center h-full w-1/2 md:max-w-33 md:max-h-33 max-md:order-5 ">
          <Image
            src={privacyShield}
            alt="Privacy Shield"
            height={133}
            width={133}
            className="object-cover object-center h-full w-full max-md:max-w-20 max-md:max-h-20 "
          />
        </div>
        <div className="max-md:flex max-md:justify-center h-full w-1/2 md:max-w-35.5 md:max-h-27.5 max-md:order-6 ">
          <Image
            src={pipeda}
            alt="PIPEDA"
            width={142}
            height={111}
            className="object-cover object-center h-full w-full max-md:max-w-22.5 max-md:max-h-18"
          />
        </div>
      </div>
    </div>
  );
};

export default Awards;
