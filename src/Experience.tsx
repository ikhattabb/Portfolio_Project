import { CodeXml, Network, Layers } from "lucide-react";
import Label from "./label";
const info = [
  {
    id: 1,
    title: "Founder",
    company: "company name",
    logo: CodeXml,
    date: "Dec 2026 - Present",
    logoStyle: "bg-white text-black border border-neutral-200",
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "company name",
    logo: Network,
    date: "Feb 2022 - Aug 2023",
    logoStyle: "bg-[#082F3E] text-sky-300",
  },
  {
    id: 3,
    title: "Full-Stack Developer",
    company: "company name",
    logo: Layers,
    date: "Sep 2024 - Oct 2026",
    logoStyle: "bg-neutral-800 text-white",
  },
];

const Experience = () => {
  return (
    <section className="flex w-full flex-col gap-8" id="experience">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-black">
          Experience
        </h2>

        <Label title="3+ years" bg="bg-amber-100/70" light={false} text="text-amber-600"/>
      </div>

      {/* Experience List */}
      <ul className="flex flex-col gap-7">
        {info.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between gap-4"
          >
            {/* Left Side */}
            <div className="flex items-center gap-3.5">
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${item.logoStyle}`}
              >
                <item.logo className="size-6" />
              </div>

              {/* Title and Company */}
              <div className="flex flex-col gap-0.5">
                <h3 className="text-sm font-medium leading-tight text-neutral-900 sm:text-base">
                  {item.title}
                </h3>

                <p className="text-sm leading-tight text-neutral-500">
                  {item.company}
                </p>
              </div>
            </div>

            {/* Right Side */}
            <p className="shrink-0 text-right text-xs text-neutral-400 sm:text-sm">
              {item.date}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Experience;