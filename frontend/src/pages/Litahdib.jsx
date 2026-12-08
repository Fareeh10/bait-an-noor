import {
  BookOpen,
  Heart,
  GraduationCap,
  Users,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const learningValues = [
  {
    title: "Islamic Knowledge",
    description:
      "Developing a deeper understanding of Islamic teachings and principles.",
    icon: BookOpen,
  },
  {
    title: "Strengthening Faith",
    description:
      "Nurturing a meaningful connection with Allah through knowledge and reflection.",
    icon: Heart,
  },
  {
    title: "Personal Growth",
    description:
      "Applying Islamic values to everyday life and personal development.",
    icon: GraduationCap,
  },
  {
    title: "Learning Together",
    description:
      "Growing through shared knowledge and a supportive learning environment.",
    icon: Users,
  },
];

export default function Litahdib() {
  return (
    <main className="overflow-hidden">

      {/* ABOUT */}
      <section id="about" className="px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">

          <span className="text-sm font-bold uppercase tracking-widest text-[#8061B9]">
            Our Purpose
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            A Journey Towards Knowledge and Growth
          </h2>

          <p className="mt-6 text-lg leading-9 text-gray-600">
            Seeking knowledge is a lifelong journey. At Bait an Noor
            Litahdib, we aim to provide an environment where women can
            deepen their understanding of Islam, strengthen their faith
            and find guidance in applying Islamic teachings to their
            everyday lives.
          </p>

        </div>
      </section>

      {/* LEARNING VALUES */}
      <section className="bg-[#F8F5FC] px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">

            <span className="text-sm font-bold uppercase tracking-widest text-[#8061B9]">
              Our Learning Approach
            </span>

            <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Growing Through Knowledge
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-8 text-gray-600">
              Encouraging meaningful learning that strengthens faith,
              nurtures character and inspires positive growth.
            </p>

          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {learningValues.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="rounded-3xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-[#8061B9] hover:shadow-xl"
                >

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1EAFE]">
                    <Icon size={28} className="text-[#8061B9]" />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-gray-900">
                    {value.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {value.description}
                  </p>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">

          <Sparkles size={32} className="mx-auto text-[#8061B9]" />

          <h2 className="mt-6 text-3xl font-bold text-gray-900 md:text-4xl">
            Make Knowledge a Part of Your Journey
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Take a step towards deeper understanding, stronger faith
            and meaningful personal growth.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#8061B9] px-8 py-4 font-semibold text-white transition hover:bg-[#6C4DA1]"
          >
            Get in Touch
            <ArrowRight size={18} />
          </a>

        </div>
      </section>

    </main>
  );
}