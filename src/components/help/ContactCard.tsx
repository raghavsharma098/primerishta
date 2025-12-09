import React from "react";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { TContacts } from "@/hooks/useContacts";

export type ContactusTypeProps = TContacts & {
  showFull: boolean;
};

const ContactCard = ({
  country,
  contacts,
  workingHours,
  companyDetail,
  showFull = false,
}: ContactusTypeProps) => {
  const formatPhoneNumber = (phone: string) => {
    return phone.replace(/[+\s-]/g, "");
  };
  return (
    <Card className="w-full flex md:flex-row gap-8 p-3 md:p-5 bg-[#FBFBFB] shadow-md md:border-[#D5D5D587]/53">
      <div className="flex flex-col gap-2.5 md:gap-4">
        <div className="w-full flex gap-3.5 items-center">
          {country.flag && (
            <div className="relative w-full h-7 md:h-11 max-w-10 md:max-w-16">
              <Image
                src={country.flag}
                alt={country.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover rounded-sm"
              />
            </div>
          )}
          {/* {Icon && <Icon className="w-full h-7 md:h-11 max-w-10 md:max-w-16" />} */}
          <h2 className="text-sm md:text-lg text-black">{country.name}</h2>
        </div>
        <div className="flex gap-2 items-center mt-1">
          <svg
            width="24"
            height="26"
            viewBox="0 0 24 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="max-md:h-4 max-md:w-4"
          >
            <g clipPath="url(#clip0_5175_11416)">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M0.289026 4.73588C2.19227 6.05346 4.08037 7.37856 5.67411 9.08474C4.76055 13.1512 8.40673 16.4002 11.7321 18.3143C13.0339 19.0636 13.6093 19.5889 15.0585 19.3365L20.7656 24.9714C10.0253 28.6063 -2.0281 13.3563 0.289026 4.73588ZM16.5297 17.8877L17.7816 16.6063C18.1426 16.2362 18.7386 16.2315 19.1058 16.5955L23.7215 21.1751C24.0885 21.5391 24.0932 22.1397 23.7322 22.5095L22.4799 23.7911C22.1187 24.161 21.5227 24.1657 21.1554 23.8017L16.5398 19.2221C16.1725 18.8583 16.1681 18.2577 16.5297 17.8877ZM1.41397 2.0407L2.32249 0.929024C2.71194 0.452531 3.41776 0.383763 3.89059 0.776229L8.61589 4.69905C9.08872 5.09193 9.15636 5.8028 8.76731 6.2799L7.85839 7.39097C7.46874 7.86808 6.76312 7.93623 6.29009 7.54377L1.56559 3.62094C1.09276 3.22848 1.02412 2.5172 1.41397 2.0407Z"
                fill="#6181FE"
              />
            </g>
            <defs>
              <clipPath id="clip0_5175_11416">
                <rect
                  width="24"
                  height="25"
                  fill="white"
                  transform="translate(0 0.521484)"
                />
              </clipPath>
            </defs>
          </svg>
          <a
            href={`tel:${contacts.phone}`}
            className="text-sm md:text-xl font-medium text-black pt-1"
          >
            {contacts.phone}
          </a>
        </div>
        <div className="flex gap-2 items-center">
          <svg
            width="24"
            height="25"
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="max-md:h-4 max-md:w-4"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M20.5 4.00925C19.3932 2.89975 18.0759 2.02009 16.6247 1.42137C15.1734 0.822649 13.617 0.516785 12.046 0.521539C5.46 0.521539 0.1 5.85609 0.1 12.4136C0.0998726 14.5005 0.651686 16.5506 1.7 18.3581L0 24.5215L6.336 22.8667C8.08716 23.8167 10.0495 24.3151 12.044 24.3166C14.4084 24.317 16.7198 23.6198 18.686 22.3131C20.6522 21.0063 22.1847 19.1487 23.0899 16.9752C23.995 14.8017 24.2321 12.4099 23.7711 10.1023C23.3101 7.79474 22.1717 5.67502 20.5 4.01124V4.00925ZM12.05 22.3135C10.2695 22.3127 8.52199 21.8349 6.991 20.9303L6.627 20.7144L2.867 21.6946L3.867 18.0476L3.632 17.6735C2.32891 15.6147 1.83442 13.15 2.24314 10.7512C2.65187 8.35226 3.93511 6.18754 5.84735 4.67116C7.7596 3.15478 10.1666 2.3932 12.6078 2.53214C15.049 2.67108 17.353 3.70078 19.079 5.42423C20.4692 6.80792 21.416 8.57071 21.7995 10.4897C22.183 12.4088 21.9861 14.3979 21.2337 16.2056C20.4813 18.0133 19.2071 19.5584 17.5722 20.6456C15.9374 21.7328 14.0153 22.3132 12.049 22.3135H12.05ZM17.5 14.9042C17.2 14.754 15.733 14.0375 15.461 13.938C15.189 13.8385 14.989 13.7878 14.786 14.0883C14.583 14.3888 14.014 15.0545 13.84 15.2545C13.666 15.4545 13.491 15.4804 13.195 15.3301C12.899 15.1799 11.932 14.8664 10.795 13.8534C10.1402 13.2524 9.57757 12.5591 9.125 11.7956C8.95 11.4971 9.106 11.3369 9.258 11.1916C9.41 11.0464 9.558 10.8453 9.705 10.6712C9.82931 10.5211 9.93042 10.3534 10.005 10.1737C10.0447 10.0918 10.0633 10.0013 10.0591 9.91045C10.0549 9.8196 10.0281 9.73122 9.981 9.65326C9.9 9.504 9.3 8.04125 9.06 7.44521C8.82 6.84916 8.571 6.94768 8.387 6.93375C8.203 6.91981 8.014 6.92479 7.817 6.92479C7.66512 6.92833 7.51563 6.96314 7.37795 7.02702C7.24026 7.0909 7.11736 7.18247 7.017 7.29595C6.748 7.59148 5.975 8.31291 5.975 9.77565C5.975 11.2384 7.044 12.6494 7.194 12.8504C7.344 13.0514 9.3 16.0515 12.3 17.3382C13.012 17.6426 13.568 17.8257 14 17.967C14.6092 18.1499 15.2527 18.1897 15.88 18.0835C16.454 17.9999 17.646 17.366 17.897 16.6725C18.148 15.9789 18.147 15.3789 18.072 15.2605C17.997 15.142 17.803 15.0555 17.502 14.9032L17.5 14.9042Z"
              fill="#25D366"
            />
          </svg>

          <a
            href={`https://wa.me/${formatPhoneNumber(contacts.whatsapp)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm md:text-xl font-medium text-black pt-1 text-nowrap"
          >
            {contacts.whatsapp}
          </a>
        </div>
        <Separator />
        <p className="text-xs text-[#434343]">Working Hours</p>
        <h2 className="text-xs md:text-sm font-medium text-[#434343] -mt-2 text-nowrap">
          {workingHours.from} to {workingHours.to} {workingHours.timeZone}
        </h2>
      </div>
      {showFull && (
        <div className="w-full md:columns-2 gap-x-10 space-y-2 text-[#434343] font-medium text-sm md:text-lg">
          <div>
            <h5 className="text-sm md:text-base font-normal">Company Name</h5>
            <p>{companyDetail.name}</p>
          </div>

          <div>
            <h5 className="text-xs md:text-base font-normal">CIN</h5>
            <p>{companyDetail.cin}</p>
          </div>
          <div>
            <h5 className="text-xs md:text-base font-normal">PAN</h5>
            <p>{companyDetail.pan}</p>
          </div>
          <div>
            <h5 className="text-xs md:text-base font-normal">TAN</h5>
            <p>{companyDetail.tan}</p>
          </div>
          <div>
            <h5 className="text-xs md:text-base font-normal">GST</h5>
            <p>{companyDetail.gst}</p>
          </div>
          <div>
            <h5 className="text-xs md:text-base font-normal">Address</h5>
            <p>{companyDetail.address}</p>
          </div>
        </div>
      )}
    </Card>
  );
};

export default ContactCard;
