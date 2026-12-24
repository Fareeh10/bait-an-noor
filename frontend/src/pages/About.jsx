import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  HeartHandshake,
  Users,
  ArrowRight,
  Compass,
} from "lucide-react";

const values = [
  {
    icon: BookOpen,
    title: "Authentic Knowledge",
    text: "Learning rooted in the Qur'an and Sunnah, presented with clarity and care.",
  },
  {
    icon: HeartHandshake,
    title: "Character & Faith",
    text: "Helping learners strengthen their relationship with Allah and live Islamic values with confidence.",
  },
  {
    icon: Users,
    title: "A Nurturing Community",
    text: "Supportive, engaging learning environments for children, teens, and adult women.",
  },
  {
    icon: Compass,
    title: "Learning with Purpose",
    text: "Connecting what learners study with thoughtful practice in their everyday lives.",
  },
];

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      {/* Introduction */}
      <section className="pt-32 pb-12 md:pt-36 md:pb-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex items-center gap-4">
            <div className="h-px w-12 bg-[#D4A037]" />
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#C58B13]">
              About Us
            </p>
          </div>

          <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
            About Bait An Noor Academy
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-8 text-gray-600 md:text-lg">
            Bait An Noor Academy is an online Islamic educational platform
            offering live classes in Qur'an, Arabic, and Islamic Studies.
            Through engaging lessons and experienced teaching, we support
            learners of every age as they grow in knowledge, character, and faith.
          </p>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="bg-[#d0d0d041] py-15">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <article className="rounded-3xl bg-white p-8 shadow-sm md:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D4A037]">
                Our Mission
              </p>
              <h2 className="mt-4 text-2xl font-bold text-gray-900 md:text-3xl">
                Making authentic Islamic knowledge accessible
              </h2>
              <p className="mt-5 leading-8 text-gray-600">
                Our mission is to provide structured, approachable, and
                meaningful education that helps learners understand the Qur'an,
                develop Arabic skills, and practise Islam with clarity and purpose.
              </p>
            </article>

            <article className="rounded-3xl bg-white p-8 shadow-sm md:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D4A037]">
                Our Vision
              </p>
              <h2 className="mt-4 text-2xl font-bold text-gray-900 md:text-3xl">
                Nurturing confident hearts and informed minds
              </h2>
              <p className="mt-5 leading-8 text-gray-600">
                We envision a community of lifelong learners who carry knowledge
                into daily life, uphold strong values, and contribute positively
                to their families and wider communities.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="max-w-5xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D4A037]">
              Meet the Founder
            </p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Faseeha Khaleel
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              Faseeha Khaleel founded Bait An Noor Academy with a vision to make meaningful Islamic learning accessible to learners and families. She brings 5 years of dedicated teaching experience, guiding students of all ages with clarity, patience, and genuine care. Her inspiration to establish the academy grew from a desire to create a welcoming, structured learning environment where authentic knowledge is nurtured alongside character development—empowering individuals and families to build a lasting, practical connection with their faith.
            </p>
          </div>
        </div>
      </section>


      {/* Values */}
      <section className="bg-[#d0d0d041] py-15">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D4A037]">
              What We Believe
            </p>
            <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Education that reaches beyond the classroom
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <Icon className="h-8 w-8 text-[#D4A037]" />
                <h3 className="mt-5 text-lg font-bold text-gray-900">{title}</h3>
                <p className="mt-3 leading-7 text-gray-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-[#db9f2f] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Begin your learning journey with us
          </h2>
          <p className="max-w-2xl text-lg leading-8 opacity-95">
            Explore our programmes and find the pathway that is right for you
            or your child.
          </p>
          <a
            href="https://wa.me/917356276386?text=Hello%20Bait%20an%20Noor,%20I%20would%20like%20to%20know%20more%20about%20the%20academy"
            className="px-6 py-3 bg-white text-black shadow-2xl rounded-lg hover:text-[#5f349a] sansation-bold transition-colors duration-300"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}
