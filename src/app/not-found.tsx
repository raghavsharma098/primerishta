import React from "react";
import pagenotfound from "@/images/pagenotfound.svg";
import Image from "next/image";
import Link from "next/link";

const page = () => {
  return (
    <section>
      <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
        <Image src={pagenotfound} alt="Page not found" className="w-72 mb-16" />

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Opps! Page Not Found
        </h1>

        <p className="text-gray-600 mb-2">
          This page is not exit or has been removed.
        </p>
        <Link href="/" className="text-purple-600 hover:underline">
          Back to Home
        </Link>
      </div>
    </section>
  );
};

export default page;
