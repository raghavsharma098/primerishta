import Image from "next/image";
import React from "react";
import creditCard from "@/images/credit-card.png";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const SuccessPage = () => {
  return (
    <section className="py-24 max-md:px-[var(--padding-mb)] md:px-16 h-screen md:h-[calc(100dvh-80px-48px)] flex flex-col items-center gap-4">
      <div className="relative h-32 w-32">
        <Image
          src={creditCard}
          alt=""
          fill
          className="object-cover h-full w-full"
        />
      </div>
      <h2 className="text-2xl md:text-[40px] font-semibold text-center">
        Activate Your Account
      </h2>
      <p className="text-2xl">Your subscription has been activated</p>
      <Button
        className="md:w-sm h-[60px] text-xl mt-4 font-semibold bg-[#47B973] hover:bg-[#47B973]/90 text-white cursor-pointer"
        asChild
      >
        <Link href={"#"} className="pt-4">
          Continue to Login
        </Link>
      </Button>
    </section>
  );
};

export default SuccessPage;
