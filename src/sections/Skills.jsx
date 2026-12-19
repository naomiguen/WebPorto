import { SKILLS, SKILL_TAGS } from "../constants";
import { BrainCircuit, Sparkles } from "lucide-react";
import Reveal from "../components/Reveal";
import Starfield from "../components/Starfield";
import useLang from "../i18n/useLang";

// Ikon kartu keahlian tanpa logo, menurut `key` di SKILL_TAGS
const TAG_ICONS = { teknik: BrainCircuit, "non-teknis": Sparkles };

// Satu baris logo yang berjalan terus ke samping.
// Daftar diulang 4x (dua paruh identik) supaya tidak ada celah kosong di layar lebar,
// lalu digeser -50% = satu paruh penuh, sehingga loop-nya mulus.
const MarqueeRow = ({ items, reverse = false, duration = "45s" }) => {
  const loop = [...items, ...items, ...items, ...items];

  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-x-auto">
      <div
        className="flex w-max gap-4 sm:gap-6 py-3 animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ animationDuration: duration, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {loop.map((skill, i) => (
          <div
            key={i}
            aria-hidden={i >= items.length}
            className="group flex w-28 sm:w-36 shrink-0 flex-col items-center gap-3 rounded-2xl border-b-4 border-[#AC1754] bg-white px-3 py-5 sm:py-6 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
          >
            {skill.icon ? (
              <img
                src={skill.icon}
                alt={i < items.length ? skill.name : ""}
                loading="lazy"
                draggable="false"
                className="h-10 w-10 sm:h-12 sm:w-12 object-contain transition-transform duration-300 group-hover:scale-110"
              />
            ) : (
              // Tidak ada logonya: singkatan dalam kotak berwarna
              <span
                aria-hidden="true"
                className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#AC1754] to-[#E53888] text-sm sm:text-base font-black text-white transition-transform duration-300 group-hover:scale-110"
              >
                {skill.mono}
              </span>
            )}
            <span className="text-center text-xs sm:text-sm font-bold leading-tight text-[#AC1754]">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const { t, tr } = useLang();
  return (
    <section id="keahlian" className="relative overflow-hidden bg-[#F7A8C4] py-12 sm:py-16 md:py-20">
      <Starfield count={18} seed={67} palette="soft" />

      <Reveal className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-4 text-center text-2xl title-pop font-black uppercase tracking-widest sm:text-3xl md:text-4xl">
          {t.section.skills}
        </h2>
        <p className="mx-auto mb-10 w-fit max-w-full rounded-full bg-[#AC1754] px-5 py-2 text-center text-sm font-semibold leading-snug text-white shadow-lg shadow-[#AC1754]/30 sm:mb-14 sm:text-base">
          {t.skillsSubtitle}
        </p>
      </Reveal>

      <Reveal delay={150} className="relative z-10 space-y-2 sm:space-y-4">
        <MarqueeRow items={SKILLS.coding} duration="45s" />
        <MarqueeRow items={SKILLS.machineLearning} reverse duration="42s" />
        <MarqueeRow items={SKILLS.dataTools} duration="50s" />
      </Reveal>

      {/* Teknik & keahlian non teknis */}
      <div className="relative z-10 mx-auto mt-10 grid max-w-6xl gap-6 px-4 sm:mt-14 sm:gap-8 sm:px-6 md:grid-cols-2">
        {SKILL_TAGS.map((group, index) => {
          const Icon = TAG_ICONS[group.key] ?? Sparkles;
          return (
            <Reveal key={group.key} delay={index * 120} className="h-full">
              <article className="h-full rounded-3xl border-b-8 border-[#AC1754] bg-white p-6 shadow-xl sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-[#F7A8C4] p-3">
                    <Icon size={24} className="text-[#AC1754]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#AC1754] sm:text-2xl">
                    {tr("skillTags", group.key, "title", group.title)}
                  </h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {tr("skillTags", group.key, "items", group.items).map((item) => (
                    <li key={item} className="rounded-full bg-[#F7A8C4]/40 px-3.5 py-1.5 text-sm font-semibold text-[#8E1244]">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
