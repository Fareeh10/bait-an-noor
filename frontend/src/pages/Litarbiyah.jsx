import {
  Sprout,
  Leaf,
  Flower2,
  Gem,
  Lightbulb,
  ArrowRight,
  X,
  Clock,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { useEffect, useState } from "react";

const programs = [
  {
    title: "Buds",
    age: "Ages 3–4",
    grade: "",
    description: "Introducing Qur'an, Arabic and Islamic character.",
    icon: Sprout,
    focus: "Joyful Discovery, Listening & Spiritual Bonding",
    overview:
      "Our youngest learners take their very first steps into structured learning through warmth, rhythm, and play. Sessions are short, highly interactive, and designed to hold little attention spans without screen fatigue.",
    highlights: [
      {
        heading: "Islamic Foundations",
        text: "Short daily Duas (waking up, eating, sleeping), basic Islamic greetings, love for Allah and Prophet Muhammad ﷺ through simple stories, and short Surahs through gentle repetition.",
      },
      {
        heading: "Skills",
        text: "Identifying colors, shapes, and numbers (1–10) through hands-on activities, show-and-tell, and guided play.",
      },
    ],
    schedule: "30–40 minutes per session | 3 days a week (approx. 2 hours/week)",
  },
  {
    title: "Blooms",
    age: "Ages 5–7",
    grade: "",
    description: "Building love for learning through engaging lessons.",
    icon: Leaf,
    focus: "Foundational Literacy, Wonder & Good Habits",
    overview:
      "Placeholder overview for Blooms — describe how children build consistency and curiosity at this stage.",
    highlights: [
      {
        heading: "Islamic Foundations",
        text: "Add Blooms Qur'an, Arabic, and Islamic studies details here.",
      },
      {
        heading: "Skills",
        text: "Add Blooms core skills and activities here.",
      },
    ],
    schedule: "45 minutes per session | 3 days a week",
  },
  {
    title: "Blossoms",
    age: "Ages 8–10",
    grade: "",
    description: "Strengthening Qur'an, Arabic and Islamic understanding.",
    icon: Flower2,
    focus: "Fluency, Understanding & Practising Islam",
    overview:
      "Placeholder overview for Blossoms — describe how learners deepen their recitation and everyday practice.",
    highlights: [
      {
        heading: "Islamic Foundations",
        text: "Add Blossoms Qur'an, Arabic, and Islamic studies details here.",
      },
      {
        heading: "Skills",
        text: "Add Blossoms core skills and activities here.",
      },
    ],
    schedule: "45–60 minutes per session | 3 days a week",
  },
  {
    title: "Brilliants",
    age: "Ages 11–12",
    grade: "Grades 6 – 7",
    description: "Developing confident young Muslims with strong values.",
    icon: Gem,
    focus: "Identity, Reflection & Moral Courage",
    overview:
      "Placeholder overview for Brilliants — describe how pre-teens connect Islamic principles to real life.",
    highlights: [
      {
        heading: "Islamic Foundations",
        text: "Add Brilliants Qur'an, Arabic, and Islamic studies details here.",
      },
      {
        heading: "Skills",
        text: "Add Brilliants core skills and activities here.",
      },
    ],
    schedule: "60 minutes per session | 3 days a week",
  },
  {
    title: "Beacons",
    age: "Ages 13–15 (Girls)",
    grade: "Grades 8 – 10",
    description: "Preparing future leaders with knowledge and character.",
    icon: Lightbulb,
    focus: "Purpose, Sisterhood & Leadership",
    overview:
      "Placeholder overview for Beacons — describe how young women grow in conviction, clarity, and leadership.",
    highlights: [
      {
        heading: "Islamic Foundations",
        text: "Add Beacons Qur'an, Arabic, and Islamic studies details here.",
      },
      {
        heading: "Skills",
        text: "Add Beacons core skills and activities here.",
      },
    ],
    schedule: "60 minutes per session | 3 days a week",
  },
];

export default function Litarbiyah() {
  const [selectedProgram, setSelectedProgram] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Close modal on Escape key & prevent background scroll when open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProgram(null);
    };

    if (selectedProgram) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProgram]);

  return (
    <section className="py-24">
      <br />
      <br />
      <div className="mx-auto max-w-7xl px-6">
        {/* Introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#FFF4DD] px-5 py-2 text-sm font-semibold tracking-wide text-[#C58B13]">
            BAIT AN NOOR LITARBIYA
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
            Nurturing Young Hearts,
            <span className="text-[#D4A037]"> Building Bright Futures</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-gray-600 md:text-lg">
            Every child is a unique trust and a seed of potential. At Bait an
            Noor, we believe that the early years are an important foundation
            for developing faith, knowledge and beautiful character. Our
            carefully structured learning journey guides children through
            age-appropriate stages, helping them grow in their understanding of
            the Qur'an, Arabic and Islamic values.
          </p>

          <div className="mx-auto mt-8 h-1 w-20 rounded-full bg-[#D4A037]" />
        </div>

        {/* Programs */}
        <div className="mt-16">
          <h3 className="text-center text-2xl font-bold text-gray-900">
            Our Learning Journey
          </h3>

          <p className="mt-3 text-center text-gray-500">
            Five stages of growth, each designed for a different phase of
            childhood.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {programs.map((program) => {
              const Icon = program.icon;

              return (
                <div
                  key={program.title}
                  className="group relative overflow-hidden rounded-3xl border border-[#D4A037] bg-white p-6 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF4DD] transition group-hover:scale-110">
                    <Icon size={30} className="text-[#D4A037]" />
                  </div>

                  <h3 className="mt-4 text-center font-bold text-gray-900">
                    {program.title}
                  </h3>

                  <div className="mt-3 flex justify-center">
                    <span className="rounded-full bg-[#FFF4DD] px-4 py-1 text-sm font-semibold text-[#C58B13]">
                      {program.age}
                    </span>
                  </div>

                  <p className="mb-5 mt-4 text-center leading-7 text-gray-600">
                    {program.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedProgram(program)}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D4A037] py-3 font-semibold text-white transition hover:bg-[#BF8B28]"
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
      </div>

      {/* Course Details Modal */}
      {selectedProgram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProgram(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#D4A037]/40 bg-white p-6 shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProgram(null)}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-[#FFF4DD] hover:text-[#C58B13]"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="flex items-center gap-4 pr-10">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF4DD]">
                <selectedProgram.icon size={28} className="text-[#D4A037]" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-[#FFF4DD] px-3 py-0.5 text-xs font-semibold text-[#C58B13]">
                  {selectedProgram.age}
                  {selectedProgram.grade ? ` | ${selectedProgram.grade}` : ""}
                </span>
                <h3
                  id="modal-title"
                  className="mt-1 text-2xl font-bold uppercase tracking-wide text-gray-900"
                >
                  {selectedProgram.title}
                </h3>
              </div>
            </div>

            {/* Focus Banner */}
            <div className="mt-6 rounded-2xl border border-[#D4A037]/30 bg-[#FFF9EC] p-4">
              <div className="flex items-start gap-2.5">
                <Sparkles
                  size={18}
                  className="mt-0.5 shrink-0 text-[#D4A037]"
                />
                <p className="text-sm font-semibold text-gray-900">
                  Focus:{" "}
                  <span className="font-normal text-gray-700">
                    {selectedProgram.focus}
                  </span>
                </p>
              </div>
            </div>

            {/* Overview */}
            <p className="mt-5 leading-7 text-gray-600">
              {selectedProgram.overview}
            </p>

            {/* What They Learn */}
            <div className="mt-6">
              <h4 className="text-base font-bold text-gray-900">
                What They Learn
              </h4>

              <div className="mt-3 space-y-4">
                {selectedProgram.highlights.map((item) => (
                  <div
                    key={item.heading}
                    className="flex items-start gap-3 rounded-2xl bg-gray-50 p-4"
                  >
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-[#D4A037]"
                    />
                    <p className="text-sm leading-6 text-gray-600">
                      <span className="font-semibold text-gray-900">
                        {item.heading}:{" "}
                      </span>
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Schedule */}
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-gray-200 px-4 py-3.5">
              <Clock size={20} className="shrink-0 text-[#D4A037]" />
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-gray-900">Schedule: </span>
                {selectedProgram.schedule}
              </p>
            </div>

            {/* Footer Actions */}
            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                className="cursor-pointer rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                Close
              </button>
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4A037] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#BF8B28]"
              >
                Enquire Now
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}