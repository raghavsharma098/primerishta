import Image from "next/image";
import React from "react";
import undermaintainance from "@/images/undermaintainance.svg";
const UnderMaintenance = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      <Image
        src={undermaintainance}
        alt="Under Maintenance"
        className="w-72 mb-16"
      />

      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
        Sorry! We Are Under Maintenance
      </h1>

      <p className="text-gray-600 mb-2">
        Sorry for the inconvenience, but we’re performing some maintenance at
        the moment.
      </p>
      <p className="text-gray-600">
        If you need to reach us, contact us at{" "}
        <a
          href="mailto:support@yourdomain.com"
          className="text-purple-600 hover:underline"
        >
          support@primerishta.com
        </a>
      </p>
    </div>
  );
};

export default UnderMaintenance;
