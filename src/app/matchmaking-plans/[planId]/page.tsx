"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import React, { ReactNode, useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { X, Tag } from "lucide-react";
import BankForm from "../BankForm";
import payuicon from "@/images/payu.png";
import zohoicon from "@/images/zoho-logo.png";
import payglocalicon from "@/images/payglocal-logo.svg";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { TPlan, usePlans } from "@/hooks/usePlans";
import Combobox from "@/components/Combobox";
import api from "@/lib/axios";
import { toast } from "sonner";
import { AxiosError } from "axios";
import { Spinner } from "@/components/ui/spinner";
import Script from "next/script";
import { ZohoPaymentConfig, ZohoPaymentInstance } from "@/types/zoho";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

interface IGLInitiateResponse {
  gid: string;
  status: string;
  message: string;
  timestamp: string;
  reasonCode: string;
  data: {
    redirectUrl: string;
    statusUrl: string;
    merchantTxnId: string;
  };
  errors: object | null;
}

interface ICoupon {
  code: string;
  discountPercent: number;
  isActive: boolean;
}

const SubscriptionPayment = () => {
  const params = useParams();
  const planId = params?.planId as string;
  const router = useRouter();

  const { data: plans = [] } = usePlans();
  const [profiles, setProfiles] = useState(1);
  const [total, setTotal] = useState<number>(0);
  const [coupon, setCoupon] = useState<ICoupon | null>(null);
  const [couponCode, setCouponCode] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<TPlan | null>(null);
  const [paymentMode, setPaymentMode] = useState<
    "bank" | "zoho" | "payu" | "payglocal"
  >("zoho");

  const [isBankPayment, setIsBankPayment] = useState(false);
  const [payGlocalResponse, setPayGlocalResponse] =
    useState<IGLInitiateResponse | null>(null);
  const [isPaymentProcessed, setIsPaymentProcessed] = useState(false);
  const [isValidatingCoupon, setIsValidatingCoupon] = useState(false);

  const [instance, setInstance] = useState<ZohoPaymentInstance | null>(null);

  const handleScriptLoad = () => {
    if (window.ZPayments) {
      const config: ZohoPaymentConfig = {
        account_id: process.env.NEXT_PUBLIC_ZOHO_ACCOUNT_ID || "",
        domain: "IN",
        otherOptions: {
          api_key: process.env.NEXT_PUBLIC_ZOHO_API_KEY || "",
        },
      };
      const zp = new window.ZPayments(config);
      setInstance(zp);
      console.log("✅ Zoho Payment SDK initialized");
    }
  };

  const handlePayment = async () => {
    if (isPaymentProcessed) return;

    if (paymentMode === "bank") {
      setIsBankPayment(true);
    } else if (paymentMode === "payglocal") {
      setIsPaymentProcessed(true);
      const payload = {
        totalAmount: total,
        txnCurrency: selectedPlan?.pricing.country.currency,
        planId: selectedPlan?._id,
        coupon: coupon?.code,
      };
      try {
        const { data } = await api.post("/payments/initiate", payload);
        if (data.statusCode === 200) {
          const responseData = data.data as IGLInitiateResponse;
          setPayGlocalResponse(responseData);
          checkPaymentStatus(responseData.data.merchantTxnId);
        } else {
          toast.error(data.message);
        }
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>;
        const msg =
          error.response?.data?.message ||
          error.message ||
          "Something went wrong!";
        toast.error(msg);
      } finally {
        setIsPaymentProcessed(false);
      }
    } else if (paymentMode === "zoho") {
      setIsPaymentProcessed(true);
      try {
        // payload for payment session creation
        const payload = {
          totalAmount: total,
          txnCurrency: selectedPlan?.pricing.country.currency,
          description: selectedPlan?.title,
          planId: selectedPlan?._id,
          coupon: coupon?.code,
        };

        const { data } = await api.post(
          "/payments/initiatezohopayment",
          payload
        );
        if (data.statusCode === 200) {
          const responseData = data.data as {
            payments_session_id: string;
            reference_number: string;
          };
          // prepare options for payment checkout
          const options = {
            amount: `${total}`,
            currency_code: selectedPlan?.pricing.country.currency || "INR",
            payments_session_id: responseData.payments_session_id,
            business: "primerishta",
            description: selectedPlan?.title || "",
            invoice_number: "",
            reference_number: responseData.reference_number,
            address: {},
          };
          if (instance) {
            const data = await instance.requestPaymentMethod(options);
            if (data.payment_id) {
              router.push("/matchmaking-plans/success");
            }
          }
        } else {
          toast.error(data.message);
        }
      } catch (err) {
        const error = err as AxiosError<{ message?: string; code?: string }>;
        const msg =
          error.response?.data?.message ||
          error.message ||
          "Something went wrong!";
        toast.error(msg);
      } finally {
        setIsPaymentProcessed(false);
        await instance?.close();
      }
    } else if (paymentMode === "payu") {
      setIsPaymentProcessed(true);
      try {
        // payload for payment session creation
        const payload = {
          totalAmount: total,
          txnCurrency: selectedPlan?.pricing.country.currency,
          description: selectedPlan?.title,
          planId: selectedPlan?._id,
          coupon: coupon?.code,
        };

        const { data } = await api.post(
          "/payments/initiatepayupayment",
          payload
        );
        if (data.statusCode === 200) {
          // redirect to payment page
          router.push(data.data.paymentLink);
        } else {
          toast.error(data.message);
          setIsPaymentProcessed(false);
        }
      } catch (err) {
        const error = err as AxiosError<{ message?: string; code?: string }>;
        const msg =
          error.response?.data?.message ||
          error.message ||
          "Something went wrong!";
        toast.error(msg);
        setIsPaymentProcessed(false);
      }
    }
  };

  const checkPaymentStatus = (merchantTxnId: string) => {
    // Start polling backend for payment status
    const interval = setInterval(async () => {
      const { data } = await api.get(
        `/payments/status?merchantTxnId=${merchantTxnId}`
      );
      if (data.data.status !== "INPROGRESS") {
        setPayGlocalResponse(
          (prev) =>
            ({
              ...prev,
              status: data.data.status,
            } as IGLInitiateResponse)
        );

        if (data.data.status === "SENT_FOR_CAPTURE") {
          router.push("/matchmaking-plans/success");
        } else {
          toast.error(data.data.status);
        }

        clearInterval(interval);
        setIsPaymentProcessed(false);
      }
    }, 5000);
  };

  const handleCouponValidation = async () => {
    if (isValidatingCoupon || !couponCode) return;
    setIsValidatingCoupon(true);
    try {
      const { data } = await api.get("/coupon/validate", {
        params: { code: couponCode },
      });
      if (data.statusCode === 200) {
        setCoupon(data.data);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      const error = err as AxiosError<{ message?: string; code?: string }>;
      const msg =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong!";
      toast.error(msg);
    } finally {
      setIsValidatingCoupon(false);
    }
  };

  useEffect(() => {
    const plan = plans.find(({ _id }) => _id === planId) || null;
    setSelectedPlan(plan);
    setPaymentMode(plan?.pricing?.country.code === "IN" ? "zoho" : "payglocal");
  }, [plans, planId]);

  useEffect(() => {
    if (selectedPlan) {
      const total = profiles * selectedPlan?.pricing?.price || 0;
      let discount = 0;
      if (coupon) {
        discount = (total * coupon.discountPercent) / 100;
      }
      const finalAmount = total - discount;

      setTotal(finalAmount);
    }
  }, [profiles, selectedPlan, coupon]);

  const PageWrapper = ({ children }: { children: ReactNode }) => {
    return (
      <section className="py-16 max-md:px-[var(--padding-mb)] md:px-16 bg-[#EAF0EC]">
        <h2 className="text-2xl md:text-[40px] font-semibold text-center">
          Activate Your Account
        </h2>
        <div className="flex justify-center gap-4 mt-8">{children}</div>
      </section>
    );
  };

  if (payGlocalResponse?.status === "INPROGRESS") {
    return (
      <PageWrapper>
        <iframe
          src={payGlocalResponse?.data?.redirectUrl}
          className="w-[500px] h-[600px] bg-blue-500"
          title="PayGlocal Payment"
        />
      </PageWrapper>
    );
  }

  if (isBankPayment) {
    return (
      <PageWrapper>
        <BankForm callback={() => setIsBankPayment(false)} />
      </PageWrapper>
    );
  }

  return (
    <section className="py-16 max-md:px-[var(--padding-mb)] md:px-16 bg-[#EAF0EC]">
      <h2 className="text-2xl md:text-[40px] font-semibold text-center">
        Activate Your Account
      </h2>

      <div className="flex justify-center gap-4 mt-8">
        {/* plan detail */}
        <Card className="w-full max-w-[820px] bg-white py-10 px-6 space-y-4">
          <CardContent className="bg-[#F7F7F7] p-4 rounded-md">
            <div className="flex justify-between items-baseline">
              <h2 className="text-2xl font-semibold">{selectedPlan?.title}</h2>
              <Button
                variant="ghost"
                className="text-[#47B973] text-lg font-semibold hover:bg-transparent hover:text-[#47B973] cursor-pointer"
                asChild
              >
                <Link href={"/matchmaking-plans"}>Change</Link>
              </Button>
            </div>
            <Separator className="my-5" />

            <div className="space-y-4 grow">
              <div className="flex justify-between items-center">
                <span className="text-lg font-medium">Number of Profiles</span>
                <Combobox
                  className="!h-max has-[>svg]:px-2 w-max !bg-transparent border-0 p-0 shadow-none -mr-4"
                  searchField="label"
                  placeholder=""
                  classNames={{
                    placeholder: "xl:text-base font-medium text-gray-800",
                    selected: "xl:text-base font-medium text-gray-800 p-0 ",
                  }}
                  value={profiles.toString() || "1"}
                  onChange={(e) => setProfiles(Number(e))}
                  list={[
                    {
                      label: "1 profile",
                      value: "1",
                    },
                    {
                      label: "2 profile",
                      value: "2",
                    },
                    {
                      label: "3 profile",
                      value: "3",
                    },
                    {
                      label: "4 profile",
                      value: "4",
                    },
                    {
                      label: "5 profile",
                      value: "5",
                    },
                  ]}
                />
              </div>
              <Separator className="my-4" />
              <div className="flex justify-between items-center">
                <span className="text-lg font-medium">Subscription</span>
                <button className="flex items-center gap-1 text-gray-800 font-medium mr-4">
                  {selectedPlan?.billingPeriod}
                </button>
              </div>
              <Separator className="my-4" />
            </div>
          </CardContent>
          <CardContent className="p-4">
            {/* Apply Coupon */}
            <div className="flex justify-between items-center  w-full mb-4">
              <p className="text-green-600 font-semibold">Apply Coupon</p>
              {coupon ? (
                <div className="flex justify-between items-center gap-2 rounded-sm bg-gray-200 text-sm font-normal px-2">
                  <Tag className="rotate-90 text-gray-400" size={12} />
                  <p className="pt-1 font-medium text-gray-500">
                    {coupon.code}
                  </p>
                  <button
                    className="cursor-pointer p-0"
                    onClick={() => setCoupon(null)}
                  >
                    <X className="" size={14} />
                  </button>
                </div>
              ) : (
                <>
                  {/* <Plus className="h-5 w-5 text-green-600" /> */}
                  <InputGroup className="py-5 rounded-sm !text-base placeholder:text-base focus-visible:ring-0 bg-white max-w-max">
                    <InputGroupInput
                      placeholder="Coupon code"
                      className="pt-2"
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        className="cursor-pointer bg-gray-200 hover:bg-gray-200 pt-2.5"
                        variant="secondary"
                        onClick={handleCouponValidation}
                      >
                        {isValidatingCoupon ? <Spinner /> : "Apply"}
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                </>
              )}
            </div>

            <Separator className="my-5" />

            {/* Total */}
            <div className="flex justify-between items-center">
              <div>
                <p className="text-lg font-semibold">Total Amount :</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-gray-900">
                  {selectedPlan?.pricing?.country?.currency} {total}
                </p>
                <p className="text-xs text-gray-500">(Incl. taxes)</p>
              </div>
            </div>
            <Separator className="my-5" />
            <div className="space-y-4">
              <h2 className="text-lg md:text-2xl font-semibold">
                Select payment method
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                {/* payglocal botton */}
                {selectedPlan?.pricing?.country?.code === "IN" ? (
                  <>
                    <Script
                      src="https://static.zohocdn.com/zpay/zpay-js/v1/zpayments.js"
                      strategy="afterInteractive"
                      onLoad={handleScriptLoad}
                    />
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setPaymentMode("zoho")}
                      className={`w-full h-auto flex justify-start items-center gap-4 bg-transparent rounded-md hover:bg-[#DBF1E4]  cursor-pointer border border-[#47B973] ${
                        paymentMode === "zoho" ? "bg-[#DBF1E4]" : ""
                      }`}
                    >
                      <div
                        className={cn(
                          "size-6 rounded-full border-2 flex items-center justify-center shrink-0",
                          paymentMode === "zoho"
                            ? "border-0 bg-[#47B973]"
                            : "border-[#47B973]"
                        )}
                      >
                        <div
                          className={cn(
                            "size-[19px] shrink-0  rounded-full",
                            paymentMode === "zoho"
                              ? "bg-[#47B973] border-2 border-white"
                              : "bg-white"
                          )}
                        />
                      </div>

                      <div className="relative w-28 h-16">
                        <Image
                          src={zohoicon}
                          alt="zoho"
                          fill
                          className="object-contain"
                        />
                      </div>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setPaymentMode("payglocal")}
                      className={`w-full h-auto flex justify-start items-center gap-4 bg-transparent rounded-md hover:bg-[#DBF1E4]  cursor-pointer border border-[#47B973] ${
                        paymentMode === "payglocal" ? "bg-[#DBF1E4]" : ""
                      }`}
                    >
                      <div
                        className={cn(
                          "size-6 rounded-full border-2 flex items-center justify-center shrink-0",
                          paymentMode === "payglocal"
                            ? "border-0 bg-[#47B973]"
                            : "border-[#47B973]"
                        )}
                      >
                        <div
                          className={cn(
                            "size-[19px] shrink-0  rounded-full",
                            paymentMode === "payglocal"
                              ? "bg-[#47B973] border-2 border-white"
                              : "bg-white"
                          )}
                        />
                      </div>
                      <div className="relative w-full h-16">
                        <Image
                          src={payglocalicon}
                          alt="payglocal"
                          fill
                          className="object-fill w-full h-full"
                        />
                      </div>
                    </Button>
                    {/* payu botton */}
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setPaymentMode("payu")}
                      className={`w-full h-auto flex justify-start items-center gap-4 bg-transparent rounded-md hover:bg-[#DBF1E4]  cursor-pointer border border-[#47B973] ${
                        paymentMode === "payu" ? "bg-[#DBF1E4]" : ""
                      }`}
                    >
                      <div
                        className={cn(
                          "size-6 rounded-full border-2 flex items-center justify-center shrink-0",
                          paymentMode === "payu"
                            ? "border-0 bg-[#47B973]"
                            : "border-[#47B973]"
                        )}
                      >
                        <div
                          className={cn(
                            "size-[19px] shrink-0  rounded-full",
                            paymentMode === "payu"
                              ? "bg-[#47B973] border-2 border-white"
                              : "bg-white"
                          )}
                        />
                      </div>
                      <div className="relative w-28 h-16">
                        <Image
                          src={payuicon}
                          alt="payu"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </Button>

                    {/* Bank Transfer */}
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setPaymentMode("bank")}
                      className={`w-full h-16 flex justify-start items-center bg-transparent rounded-md hover:bg-[#DBF1E4]  cursor-pointer border border-[#47B973] ${
                        paymentMode === "bank" ? "bg-[#DBF1E4]" : ""
                      }`}
                    >
                      <div
                        className={cn(
                          "size-6 rounded-full border-2 flex items-center justify-center shrink-0",
                          paymentMode === "bank"
                            ? "border-0 bg-[#47B973]"
                            : "border-[#47B973]"
                        )}
                      >
                        <div
                          className={cn(
                            "size-[19px] shrink-0  rounded-full",
                            paymentMode === "bank"
                              ? "bg-[#47B973] border-2 border-white"
                              : "bg-white"
                          )}
                        />
                      </div>
                      <p className="text-lg font-semibold mt-1">
                        Bank Transfer
                      </p>
                    </Button>
                  </>
                )}
              </div>
              <Button
                variant="default"
                type="submit"
                onClick={handlePayment}
                className="w-full text-lg mt-6 font-medium bg-[#47B973] hover:bg-[#47B973]/90 text-white py-5 pt-6 px-6 rounded-sm cursor-pointer"
              >
                {isPaymentProcessed ? (
                  <>
                    <Spinner className="size-6" />{" "}
                    <span className="mt-1">Processing...</span>
                  </>
                ) : (
                  "Continue To Payment"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default SubscriptionPayment;
