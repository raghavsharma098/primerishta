"use client";
import Image from "next/image";
import image1 from "@/images/aboutimage1.jpg";
import image2 from "@/images/aboutimage2.jpg";
import image3 from "@/images/aboutimage3.jpg";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import Combobox from "@/components/Combobox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useMemo, useState } from "react";
import { allCountries, top50USAStateList } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import JobForm from "./JobForm";
import { useJobs } from "@/hooks/useJobs";
import JobCardkeleton from "@/components/skeletons/JobCardSkeletion";

const Aboutus = () => {
  const [open, setOpen] = useState(false);
  const [CurrentJob, setCurrentJob] = useState("");
  const [form, setForm] = useState({
    accountFor: "",
    name: "",
    phone: "",
    countryCode: "",
  });

  const handleChange = (value: string, name: string) => {
    console.log("form", form);
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const countriesList = useMemo(() => {
    return allCountries.map((item) => ({
      value: item.code,
      label: `${item.name} (${item.code})`,
    }));
  }, []);

  const { data: currentOpenings = [], isLoading } = useJobs();

  const ourCulture: {
    title: string;
    description: string;
  }[] = [
    {
      title: "Exposure",
      description:
        "Get hands-on experience in real matchmaking, diverse family interactions, and the human side of technology.",
    },
    {
      title: "Mentorship",
      description:
        "Grow with guidance from experienced matchmakers who help you develop confidence and communication skills.",
    },
    {
      title: "Equality",
      description:
        "A workspace built on respect, inclusion, and equal opportunity—every voice truly matters.",
    },
    {
      title: "Transparency",
      description:
        "Clear communication, honest processes, and an open culture that builds trust from day one.",
    },
  ];

  return (
    <>
      <section className="flex flex-col gap-4 items-center px-[var(--padding-mb)] md:px-20 py-11">
        <h1 className="text-base sm:text-xl">About us</h1>
        <h2 className="text-2xl md:text-[32px] font-semibold text-center">
          You can always count on us
          <br />
          during your journey
        </h2>

        <div className=" w-full grid grid-cols-2 gap-2 md:gap-4 mt-2 md:mt-8">
          <div className="relative w-full h-full min-h-[162px] md:h-[470px] max-md:col-span-2 md:row-span-2 overflow-hidden rounded-lg md:rounded-[20px]">
            <Image src={image1} alt="" fill className="object-cover " />
          </div>
          <div className="relative w-full h-full min-h-[68px] md:h-[225px] overflow-hidden rounded-lg md:rounded-[20px]">
            <Image src={image2} alt="" fill className="object-cover" />
          </div>
          <div className="relative w-full h-full min-h-[68px] md:h-[225px] overflow-hidden rounded-lg md:rounded-[20px]">
            <Image src={image3} alt="" fill className="object-cover" />
          </div>
        </div>

        <div className="space-y-6 w-full md:max-w-[921px] text-center mt-6 md:mt-20">
          <h2 className="text-base md:text-lg font-semibold">
            “True love is not something that comes every day,
            <br className="hidden md:block" />
            follow your heart, it knows the right answer.”
          </h2>
          <p className="text-base md:text-lg font-light">
            You can find the right cup of coffee, the right size of shoe, the
            right fit for the perfect outfit, and all of it online. Not very
            difficult, isn’t it? But what happens when we tell you that finding
            the right partner online is also equally possible. Our ancestors
            believe that matches are made in a celestial land called heaven.
            Well, we don’t entirely believe that, but to bring two right
            individuals together does take the workings of all small and big
            energies of the universe. The right timing, the right environment,
            the right mindset, and the right matchmakers!
          </p>

          <p className="text-base md:text-lg font-light">
            At Primerishta.com, we intend to be that magic-creating force that
            will unite you with your true love, the right partner….in short
            words your perfect other half!
          </p>
          <p className="text-base md:text-lg font-light">
            Primerishta.com is not just another match-making website. It was
            started with the sole intention of cutting through a market of
            business-minded matchmakers and bringing back the age-old tradition
            of matchmaking where a community would come forward to assist two
            people, meant for each other, to come together and make a beautiful
            living with each other.
          </p>
          <p className="text-base md:text-lg font-light">
            We bring you the magic of a home away from home! You may be settled
            in Canada or the United States, wondering how you can find your true
            love – the right partner! Someone who knows your culture just the
            way you do has the same mental wavelength as yours and possesses
            values that run parallel with yours. Well at Primerishta.com we
            solve this problem of yours. By assigning you a personal matchmaker,
            we ensure dedicated efforts from our end to help you find your
            companion. At Primerishta.com, your right “Rishta” with your right
            partner, is our “Prime” concern!
          </p>

          <Separator />
        </div>

        {/* our culture */}
        <div className="flex flex-col items-center text-center w-full md:mt-14">
          <p className="text-base md:text-xl font-medium">
            Life at Prime Rishta
          </p>
          <h2 className="text-[32px] font-medium">Our Culture</h2>
          <p className="text-base md:text-lg w-full md:max-w-[833px] mt-4">
            At Prime Rishta, we believe in warmth, respect, and genuine
            connection—values that mirror the relationships we help build. Our
            work culture is collaborative, positive, and people-first. Every
            team member is encouraged to contribute ideas, take ownership, and
            grow with us as we shape meaningful matchmaking experiences.
          </p>
          <div className="w-full grid max-md:grid-cols-2 md:grid-flow-col justify-evenly gap-2 md:gap-5 mt-10 ">
            {ourCulture.map(({ title, description }) => (
              <div
                key={title}
                className="px-2 md:px-6 py-4 md:py-8 space-y-2 bg-[#FFFCFA] w-full md:max-w-[244px] text-left shadow-sm rounded-md"
              >
                <h3 className="text-xl font-medium">{title}</h3>
                <p className="text-sm font-light line-clamp-4">{description}</p>
              </div>
            ))}
          </div>

          <Separator className="my-11" />
          <div className="max-w-[833px] space-y-4" id="career">
            <p className="text-base md:text-xl font-medium">Careers</p>
            <h2 className="text-[32px]">
              Join Our Team at
              <br />
              Prime Rishta
            </h2>
            <p className="text-base md:text-lg">
              Join our team at Prime Rishta and be part of a mission that brings
              people together. Work with a passionate team, grow your skills,
              and help create meaningful connections every day.
            </p>

            <Card className="p-0 mt-10 border-0">
              <CardContent className="grid grid-cols-3 md:grid-cols-12 gap-4 p-5">
                <div className="col-span-3 md:col-span-4">
                  <Label
                    htmlFor="search"
                    className="text-xs xl:text-sm mb-1 text-start"
                  >
                    Search Jobs
                  </Label>
                  <Input
                    type="text"
                    id="search"
                    name="search"
                    placeholder="eg. Matchmaker"
                    className="w-full p-2 pt-3.5 rounded-[4px] bg-white text-black h-9 xl:h-11 md:text-base xl:text-lg  focus-visible:ring-0 placeholder:text-[#B2B2B2]"
                  />
                </div>
                <div className="col-span-3">
                  <Label
                    htmlFor="country"
                    className="text-xs xl:text-sm mb-1 text-start"
                  >
                    Country
                  </Label>
                  <Combobox
                    className="h-9 w-full md:w-max xl:h-11 has-[>svg]:px-2 rounded-[4px]"
                    placeholder="Choose Country"
                    value="US"
                    searchField="label"
                    onChange={(value) =>
                      handleChange(value as string, "country")
                    }
                    list={countriesList}
                  />
                </div>
                <div className="col-span-2 md:col-span-3">
                  <Label
                    htmlFor="state"
                    className="text-xs xl:text-sm mb-1 text-start"
                  >
                    State
                  </Label>
                  <Combobox
                    className="h-9 w-full xl:h-11 has-[>svg]:px-2 rounded-[4px]"
                    placeholder="Choose State"
                    searchField="label"
                    value="California"
                    onChange={(value) => handleChange(value as string, "state")}
                    list={top50USAStateList}
                  />
                </div>
                <div className="flex items-end md:col-span-2">
                  <Button
                    variant="default"
                    className="bg-[#6282FE]/90 hover:bg-[#6282FE] text-white font-medium px-6 py-2 rounded-[4px]cursor-pointer h-9 xl:h-11 w-full pt-3.5 md:text-xs xl:text-sm"
                  >
                    Search
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          <h2 className="mt-10 text-xl font-medium">Current Openings</h2>
          <Separator className="my-4" />
          {/* Jobs */}

          <div className="mt-10 grid md:grid-cols-4 gap-10">
            {isLoading && (
              <>
                <JobCardkeleton />
                <JobCardkeleton />
                <JobCardkeleton />
                <JobCardkeleton />
              </>
            )}

            {currentOpenings.map(({ description, _id, title }) => (
              <div
                key={_id}
                className="px-6 py-4.5  space-y-1 shadow-md w-full md:max-w-[244px] text-left rounded-md"
              >
                <h2 className="text-xl font-medium">{title}</h2>
                <p className="text-sm font-light">{description}</p>
                <Button
                  className="text-sm max-md:w-full font-medium rounded-md text-white bg-[#6282FE] px-8 py-2 pt-3 mt-3 cursor-pointer"
                  onClick={() => {
                    setCurrentJob(title);
                    setOpen(true);
                  }}
                >
                  Apply
                </Button>
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            className="text-sm font-medium rounded-md border border-[#6282FE] text-[#6282FE] px-8 py-2 pt-3.5 mt-10 cursor-pointer hover:bg-primary hover:text-white hover:border-primary"
          >
            Show More
          </Button>

          <Separator className="mt-10" />
        </div>

        {/* press & media */}
        {/* <div>
        <p className="text-xl">Press & Media</p>
        <h2 className="text-2xl md:text-[40px] font-medium">
          Latest Press Releases
        </h2>
        <div>
          <div className="border border-red-500">
            <div className="relative w-full aspect-square overflow-hidden rounded-md">
              <Image src={image1} alt="" fill className="object-cover" />
            </div>
            <p className="text-sm text-[#434343]">Mar 09, 2025</p>
            <h2 className="text-xl font-medium">
              Honeywell Appoints Marc Steinberg to Board of Directors
            </h2>
          </div>
        </div>
      </div> */}
      </section>
      <JobForm
        key={CurrentJob}
        open={open}
        setState={setOpen}
        title={CurrentJob}
      />
    </>
  );
};

export default Aboutus;
