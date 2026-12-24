import {
  Sprout,
  Leaf,
  Flower2,
  Gem,
  Lightbulb,
  BookOpen,
} from "lucide-react";

import budsImage from "../assets/buds.png";
import bloomsImage from "../assets/blooms.png";
import blossomsImage from "../assets/blossoms.png";
import brilliantsImage from "../assets/brilliant.png";
import beaconsImage from "../assets/beacon.png";
import hifdhImage from "../assets/hifdh.png";

import { useEffect, useState } from "react";

import { X, Sparkles, CheckCircle2, Clock } from "lucide-react";

const programs = [
  {
    title: "Buds",
    age: "Ages 3–4",
    grade: "Pre-KG",
    description:
      "First steps in Qur'an, Arabic sounds, and love for Deen through short, interactive sessions.",
    image: budsImage,
    icon: Sprout,
    focus: "First Steps in Quran, Arabic Sounds & Love for Deen",
    overview:
      "Designed for our youngest beginners, Pre-KG introduces Islamic learning through short, lively, and interactive sessions tailored to young attention spans—building early familiarity with Arabic letters, short Surahs, and foundational Islamic habits.",
    highlights: [
      {
        heading: "Quran + Noorani",
        text: "Early recognition of Arabic letters (Huroof) with gentle pronunciation practice, plus memorizing short Surahs through warm repetition.",
      },
      {
        heading: "Islamic Studies (Fiqh, Adab, Iman, Seerah & Stories)",
        text: "Essential daily Duas, Islamic greetings, cleanliness, everyday manners (Adab), foundational concepts of Iman, and engaging moral stories from the Seerah and the lives of the Prophets.",
      },
    ],
    schedule:
      "3 days a week | 30–35 minutes per session (approx. 1 hr 30 mins – 1 hr 45 mins/week)",
  },
  {
    title: "Blooms",
    age: "Ages 5–7",
    grade: "KG",
    description:
      "Engaging lessons in Qur'an reading, basic Deen, and good manners.",
    image: bloomsImage,
    icon: Leaf,
    focus: "Early Quran Reading, Foundational Deen & Good Manners",
    overview:
      "At this stage, children build a strong, joyful connection with the Quran and Islamic values through interactive guidance, step-by-step recitation, and engaging stories.",
    highlights: [
      {
        heading: "Quran & Noorani Qaida",
        text: "Arabic alphabet recognition, proper pronunciation (Makharij), and early Quran reading.",
      },
      {
        heading: "Quran & Thadabbur",
        text: "Memorization of short Surahs from Juz Amma with simple, age-appropriate reflections.",
      },
      {
        heading: "Islamic Studies (Fiqh, Adab, Iman, Seerah & Stories)",
        text: "Essential daily Duas, Islamic greetings, cleanliness, everyday manners (Adab), foundational concepts of Iman, and inspiring stories from the Seerah and the Prophets.",
      },
    ],
    schedule: "3 days a week | 45 minutes per session (2 hours 15 mins/week)",
  },
  {
    title: "Blossoms",
    age: "Ages 8–10",
    grade: "Sub-Juniors",
    description:
      "Strengthening Tajweed fluency, Aqeedah, and everyday Islamic practice.",
    image: blossomsImage,
    icon: Flower2,
    focus: "Tajweed Fluency, Aqeedah & Everyday Islamic Practice",
    overview:
      "Children transition from early recognition to fluent Quran recitation and applying Islamic teachings in their daily routines.",
    highlights: [
      {
        heading: "Quran",
        text: "Recitation paired with understanding the meaning of what is recited.",
      },
      {
        heading: "Quran + Arabic",
        text: "Connecting Quranic Tajweed with Arabic reading, writing, and conversation.",
      },
      {
        heading: "Islamic Studies I (Fiqh, Adab & Adhkar)",
        text: "Step-by-step Wudu and Salah, daily Adhkar, and essential manners (Adab).",
      },
      {
        heading: "Islamic Studies II (Iman, Seerah & Story)",
        text: "Core beliefs (Iman), inspiring stories of the Prophets, and lessons from the Seerah of Prophet Muhammad ﷺ.",
      },
    ],
    schedule: "4 days a week | 50 minutes per session (3 hours 20 mins/week)",
  },
  {
    title: "Brilliants",
    age: "Ages 10–12",
    grade: "Juniors",
    description:
      "Developing confident young Muslims through Tajweed, Thadabbur, and applied Fiqh.",
    image: brilliantsImage,
    icon: Gem,
    focus: "Tajweed & Thadabbur, Applied Fiqh & Confident Islamic Identity",
    overview:
      "Designed for older learners ready for deeper understanding, Juniors integrates reflective Quran study, practical jurisprudence (Fiqh), and structured Arabic language skills.",
    highlights: [
      {
        heading: "Quran (Tajweed & Thadabbur)",
        text: "Accurate recitation with applied Tajweed rules alongside deeper understanding and reflection on Quranic verses.",
      },
      {
        heading: "Quran + Arabic",
        text: "Strengthened Arabic grammar, vocabulary, and comprehension rooted in Quranic usage.",
      },
      {
        heading: "Islamic Studies I (Fiqh, Adab & Adhkar)",
        text: "Practical rulings of purification (Taharah), Salah, fasting, daily supplications, and character building.",
      },
      {
        heading: "Islamic Studies II (Iman, Seerah & Story)",
        text: "Pillars of Iman, detailed Seerah of Prophet Muhammad ﷺ, and inspiring biographies from Islamic history.",
      },
    ],
    schedule: "4 days a week | 1 hour per session (4 hours/week)",
  },
  {
    title: "Beacons",
    age: "Ages 12–15 (Girls)",
    grade: "Seniors • Advanced Level",
    description:
      "Preparing young women with advanced Qur'anic reflection, Fiqh, and confident faith.",
    image: beaconsImage,
    icon: Lightbulb,
    focus:
      "Advanced Quranic Reflection, Jurisprudence for Young Women & Confident Faith",
    overview:
      "Tailored exclusively for adolescent girls in a supportive, mentorship-driven environment, Seniors moves beyond basics into analytical Islamic understanding, advanced Quran recitation, and navigating modern teenage life with strong Islamic values.",
    highlights: [
      {
        heading: "Advanced Quran (Deep Thadabbur)",
        text: "Mastery of Tajweed rules, fluent recitation, structured memorization, and thematic reflection on Quranic passages relevant to youth.",
      },
      {
        heading: "Quranic & Functional Arabic",
        text: "Intermediate Arabic grammar, vocabulary analysis, and direct comprehension of Quranic verses and classical texts.",
      },
      {
        heading: "Advanced Fiqh & Adab for Young Women",
        text: "Detailed rulings on purification (Taharah), Salah, fasting, modesty (Hayaa), personal conduct, and daily Adhkar.",
      },
      {
        heading: "Aqeedah, Seerah & Contemporary Issues",
        text: "Deepening conviction in the Pillars of Iman, analytical study of the Seerah and female role models (Sahabiyyat), and addressing real-world teen challenges with clarity and confidence.",
      },
    ],
    schedule:
      "Dedicated Girls-Only Batch | Advanced Level (Flexible weekday/weekend timings)",
  },
  {
    title: "Hifdh Kids",
    age: "All Youth Ages",
    grade: "Memorization Track",
    description:
      "Qur'an memorization, Tajweed mastery, and structured revision alongside school.",
    image: hifdhImage,
    icon: BookOpen,
    focus:
      "Precision Quran Memorization, Tajweed Mastery & Consistent Revision",
    overview:
      "A specialized track for young learners committed to memorizing the Holy Quran with accuracy, proper articulation (Makharij), and long-term retention—designed to complement their regular school schedules without overwhelm.",
    highlights: [
      {
        heading: "Hifdh + Tajweed",
        text: "Step-by-step new memorization (Sabaq) guided by strict Tajweed application and teacher correction.",
      },
      {
        heading: "Structured Muraja'ah (Revision)",
        text: "Dedicated revision sessions covering both recent portions (Sabqi) and previously memorized Surahs/Juz to ensure lasting retention.",
      },
    ],
    schedule: "3 days a week | 1 hour per session (3 hours/week)",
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
            BAIT AN NOOR LITARBIYAH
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
        <div className="mt-8">
          <h3 className="text-center text-2xl font-bold text-gray-900">
            Programs for Every Stage
          </h3>

          <p className="mt-5 text-center text-gray-500">
                We offer dedicated classes for different age groups, guiding children step by step through every stage of childhood.
            </p>

          <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {programs.map((program) => {
              return (
                <div
                  key={program.title}
                  className="group relative overflow-hidden rounded-3xl border border-[#D4A037] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <img
                    src={program.image}
                    alt={`${program.title} students learning`}
                    className="aspect-[5/3] w-full object-cover"
                  />

                  <div className="p-6">
                    <h3 className="text-center font-bold text-gray-900">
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
                    </button>
                  </div>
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
                href={`https://wa.me/917356276386?text=Hello%20Bait%20an%20Noor,%20I%20would%20like%20to%20enquire%20about%20the%20program:%20${selectedProgram.title}`}
                target="_blank"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4A037] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#BF8B28]"
              >
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}