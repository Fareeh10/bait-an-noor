import {
  Sprout,
  Leaf,
  Flower2,
  Gem,
  Lightbulb,
  ArrowRight,
} from "lucide-react";

import { useEffect } from "react";

const programs = [
  {
    title: "Buds",
    age: "Ages 3–4",
    description: "Introducing Qur'an, Arabic and Islamic character.",
    icon: Sprout,
  },
  {
    title: "Blooms",
    age: "Ages 5–7",
    description: "Building love for learning through engaging lessons.",
    icon: Leaf,
  },
  {
    title: "Blossoms",
    age: "Ages 8–10",
    description: "Strengthening Qur'an, Arabic and Islamic understanding.",
    icon: Flower2,
  },
  {
    title: "Brilliants",
    age: "Ages 11–12",
    description: "Developing confident young Muslims with strong values.",
    icon: Gem,
  },
  {
    title: "Beacons",
    age: "Ages 13–15 (Girls)",
    description: "Preparing future leaders with knowledge and character.",
    icon: Lightbulb,
  },
];

export default function Litarbiyah() {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    
    <section className="py-24">
      <br />
      <br />
      <div className="mx-auto max-w-7xl px-6">

        {/* Introduction */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-block rounded-full bg-[#FFF4DD] px-5 py-2 text-sm font-semibold tracking-wide text-[#C58B13]">
            BAIT AN NOOR LITAHDIB
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
            Knowledge That Nurtures Faith, 
            <span className="text-[#D4A037]"> Transforms Lives.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-gray-600 md:text-lg">
            At Bait an Noor, we welcome women at every stage of life on a lifelong journey of seeking authentic Islamic knowledge. Rooted in the Qur'an and Sunnah, our structured programmes strengthen faith, refine character, and nurture a deeper connection with Allah.
          </p>

          <div className="mx-auto mt-8 h-1 w-20 rounded-full bg-[#D4A037]" />
        </div>

    
      </div>
    </section>
  );
}