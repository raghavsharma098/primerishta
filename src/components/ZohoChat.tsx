"use client";

import { useEffect } from "react";

const ZohoChat = () => {
  useEffect(() => {
    // prevent multiple script loads
    if (window.$zoho?.salesiq) return;

    window.$zoho = window.$zoho || {};
    window.$zoho.salesiq = window.$zoho.salesiq || {
      widgetcode: process.env.NEXT_PUBLIC_ZOHO_SALESIQ_CODE || "",
      values: {},
      ready: () => {
        // Hide the default floating button as it's ready
        if (window.$zoho.salesiq.floatwindow) {
          window.$zoho.salesiq.floatwindow.visible("hide");
        }

        setTimeout(() => {
          if (window.$zoho.salesiq.floatbutton) {
            window.$zoho.salesiq.floatbutton.visible("hide");
          }
        }, 100);
      },
    };

    const script = document.createElement("script");
    script.id = "zsiqscript";
    script.defer = true;
    script.src = `https://salesiq.zohopublic.in/widget`;
    document
      .getElementsByTagName("script")[0]
      .parentNode?.insertBefore(script, null);
  }, []);

  return null;
};

export default ZohoChat;
