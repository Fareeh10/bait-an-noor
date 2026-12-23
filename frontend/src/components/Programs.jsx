import {
  School,
  Venus,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

const programs = [
  {
    title: "Bait an Noor Litarabiya",
    age: "Kids",
    description:
      "Introducing young minds to the Qur'an, Arabic and Islamic character through engaging learning experiences.",
    icon: School,

    colors: {
      iconBg: "bg-[#FFF4DD]",
      icon: "text-[#D4A037]",
      badge: "bg-[#FFF4DD] text-[#C58B13]",
      button: "bg-[#D4A037] hover:bg-[#BF8B28]",
      border: "border-[#D4A037]",
    },
    action : "Learn more",
    link: "/litarbiyah",
    disabled: false,
  },
  {
    title: "Bait an Noor Litahdib",
    age: "Ladies",
    description:
      "Nurturing faith, deepening Islamic knowledge and building a meaningful connection through guided learning.",
    icon: Venus,

    colors: {
      iconBg: "bg-[#F1EAFE]",
      icon: "text-[#8061B9]",
      badge: "bg-[#F1EAFE] text-[#7655AE]",
      button: "bg-[#8061B9] hover:bg-[#8061B9]",// [#6C4DA1]
      border: "border-[#8061B9]",
    },
    action : "Coming soon",
    link: "",
    disabled: true,
  },
];

export default function Programs() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-6xl px-6">

        {/* Section Heading */}
        <h2 className="text-center text-3xl font-bold text-gray-900">
          Explore Our Programs
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-500">
          Meaningful learning experiences designed to nurture
          knowledge, strengthen character and inspire lifelong growth.
        </p>

        {/* Program Cards */}
        <div className="mx-auto mt-10 grid max-w-[3xl] gap-8 md:grid-cols-2">

          {programs.map((program) => {
            const Icon = program.icon;

            return (
              <div
                key={program.title}
                className={`group relative overflow-hidden rounded-3xl border ${program.colors.border} bg-white p-8 transition duration-300`}
              >

                {/* Icon */}
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${program.colors.iconBg}`}
                >
                  <Icon
                    size={30}
                    className={program.colors.icon}
                  />
                </div>

                {/* Title */}
                <h3 className="mt-5 text-center text-xl font-bold text-gray-900">
                  {program.title}
                </h3>

                {/* Category */}
                <div className="mt-3 flex justify-center">
                  <span
                    className={`rounded-full px-4 py-1 text-sm font-semibold ${program.colors.badge}`}
                  >
                    {program.age}
                  </span>
                </div>

                {/* Description */}
                <p className="mb-6 mt-5 text-center leading-7 text-gray-600">
                  {program.description}
                </p>

                {/* Button */}
                <Link
                  to={program.link}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white ${program.disabled ? 'cursor-not-allowed' : 'hover:bg-[#BF8B28]'} transition ${program.colors.button}`}
                  disabled={program.disabled}
                >
                  {program.action}
                </Link>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}