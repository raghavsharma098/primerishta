import Image from "next/image";
import bgContainer from "@/images/text-container.png";
import Marquee from "react-fast-marquee";
import { useRatios } from "@/hooks/useRadios";

const Radio = ({
  country,
  speed = 60,
}: {
  speed?: number;
  country?: string;
}) => {
  console.log("country1", country);
  const { data = [], isLoading } = useRatios(country);
  console.log("isLoading", isLoading);
  return (
    <section
      className="bg-no-repeat bg-center bg-cover w-full relative"
      style={{
        backgroundImage: `url(${bgContainer.src})`,
      }}
    >
      <div className="w-full bg-gradient-to-r from-[#374C62]/95 to-[#3D5974]/95 flex flex-col md:flex-row gap-6 items-center justify-center max-md:px-[var(--padding-mb)] py-8 md:px-16">
        <h3 className="text-xl md:text-2xl font-semibold text-white max-w-33 max-md:text-center">
          We have Featured On
        </h3>
        <Marquee
          pauseOnHover
          autoFill
          speed={speed}
          className="w-full h-full overflow-hidden gap-6 [&>.rfm-marquee]:gap-6"
        >
          <div className="flex gap-6 w-max h-full ">
            {data.map((item) => (
              <div
                key={item._id}
                className="relative w-full max-md:h-[5rem] max-md:w-[9.68rem] md:max-w-[187px] md:max-h-[87px] rounded-[20px] overflow-hidden  bg-white flex items-center"
              >
                <Image
                  src={item.logo}
                  width={155}
                  height={80}
                  alt={item.name || ""}
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>
        </Marquee>
      </div>
    </section>
  );
};

export default Radio;
