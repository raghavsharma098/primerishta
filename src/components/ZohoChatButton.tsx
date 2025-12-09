import React, { useState } from "react";
import { Button } from "@/components/ui/button";

const ZohoChatButton = ({ btnText = "Chat Now" }: { btnText?: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => {
    // return if script not loaded
    if (!window.$zoho.salesiq) return;

    if (isOpen) {
      // Close: Hide the chat window
      window.$zoho.salesiq.floatwindow?.visible("hide");
      window.$zoho.salesiq.floatbutton?.visible("hide");
      setIsOpen(false);
    } else {
      if (window.$zoho.salesiq.floatbutton) {
        window.$zoho.salesiq.floatbutton.click();
      }
      window.$zoho.salesiq.floatwindow?.visible("show");
      setIsOpen(true);
    }
  };

  return (
    <Button
      variant="default"
      onClick={toggleChat}
      className="pt-3 px-3 md:py-5 md:pt-7 md:px-[17px] rounded-sm bg-primary text-white text-xs md:text-2xl font-semibold cursor-pointer"
    >
      {btnText}
    </Button>
  );
};

export default ZohoChatButton;
