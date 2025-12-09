/* eslint-disable @typescript-eslint/ban-ts-comment */
"use client";

import Script from "next/script";

export default function ThreeCX() {
  return (
    <>
      {/* 3CX Script */}
      <Script
        id="tcx-callus-js"
        src="https://downloads-global.3cx.com/downloads/livechatandtalk/v1/callus.js"
        strategy="afterInteractive"
      />

      {/* Call-Us Web Component */}
      {/* @ts-expect-error */}
      <call-us-selector
        phonesystem-url="https://primerishta.my3cx.ca"
        party="LiveChat602611"
        className="fixed bottom-22 right-6 cursor-pointer"
      />
    </>
  );
}
