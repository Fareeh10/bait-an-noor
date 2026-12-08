import {
  BookOpen,
  BookHeart,
  ArrowRight,
} from "lucide-react";

const programs = [
  {
    title: "Bait an Noor Litarabiya",
    age: "Kids",
    description:
      "Introducing young minds to the Qur'an, Arabic and Islamic character through engaging learning experiences.",
    icon: BookOpen,

    colors: {
      iconBg: "bg-[#FFF4DD]",
      icon: "text-[#D4A037]",
      badge: "bg-[#FFF4DD] text-[#C58B13]",
      button: "bg-[#D4A037] hover:bg-[#BF8B28]",
      border: "hover:border-[#D4A037]",
    },
  },
  {
    title: "Bait an Noor Litahdib",
    age: "Ladies",
    description:
      "Nurturing faith, deepening Islamic knowledge and building a meaningful connection with Islam.",
    icon: BookHeart,

    colors: {
      iconBg: "bg-[#F1EAFE]",
      icon: "text-[#8061B9]",
      badge: "bg-[#F1EAFE] text-[#7655AE]",
      button: "bg-[#8061B9] hover:bg-[#6C4DA1]",
      border: "hover:border-[#8061B9]",
    },
  },
];

export default function Programs() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <h2 className="text-center text-3xl font-bold text-gray-900">
          Learning Paths at Bait an Noor
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-8 text-gray-500">
          Meaningful learning experiences designed to nurture
          knowledge, strengthen character and inspire lifelong growth.
        </p>

        {/* Program Cards */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-2">

          {programs.map((program) => {
            const Icon = program.icon;

            return (
              <div
                key={program.title}
                className={`group relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-2 ${program.colors.border} hover:shadow-xl`}
              >

                {/* Icon */}
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${program.colors.iconBg} transition duration-300 group-hover:scale-110`}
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
                <button
                  className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white transition ${program.colors.button}`}
                >
                  Explore Program

                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </button>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}