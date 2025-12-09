import React from "react";
import RegistrationForm from "@/components/RegistrationForm";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="w-full h-screen md:h-[calc(100dvh-48px)] relative">
      <Image
        src="/banner.png"
        alt="Header background"
        fill
        className="object-cover object-[35%_center] md:object-top brightness-[85%]"
        priority
      />
      <div className="absolute bottom-[6%] w-full z-20 flex flex-col items-center justify-center text-center px-4 text-white space-y-6">
        <h1 className="text-[min(6vw,46px)] font-bold leading-snug font-anek-gurmukhi">
          Personalized matchmaking, <br />
          handpicked Rishta&apos;s just for YOU!
        </h1>
        <p className="hidden md:block italic text-sm sm:text-[20px] opacity-90 font-tiro-gurmukhi">
          2,00,000+ people have found their partners on Prime Rishta
        </p>
        {/* registration section */}
        <RegistrationForm />
      </div>
    </section>
  );
};

export default HeroSection;
