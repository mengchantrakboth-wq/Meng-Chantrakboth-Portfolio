import { motion } from "framer-motion";
import { Server, Database, Coffee, Leaf } from "lucide-react";
import Magnetic from "./Magnetic";
import Avatar from "./Avatar";
import {
  container,
  grad,
  badge,
  btnPrimary,
  btnGhost,
  btnRow,
} from "../lib/ui";

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const stack = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const techBase =
  "absolute grid h-[52px] w-[52px] place-items-center rounded-2xl border border-line bg-glass text-accent shadow-soft backdrop-blur-[14px]";

const techs = [
  [
    Server,
    "Laravel",
    `left-[4%] top-[4%] animate-[floatY_6s_ease-in-out_infinite]`,
  ],
  [
    Coffee,
    "Java",
    `right-[-2%] top-[20%] animate-[floatY_7s_ease-in-out_-2s_infinite] max-[760px]:right-0`,
  ],
  [
    Leaf,
    "Spring Boot",
    `bottom-[14%] left-[-2%] animate-[floatY_8s_ease-in-out_-4s_infinite] max-[760px]:left-0`,
  ],
  [
    Database,
    "PostgreSQL",
    `bottom-[2%] right-[8%] animate-[floatY_6.5s_ease-in-out_-3s_infinite]`,
  ],
];

export default function Hero() {
  return (
    <section
      id="home"
      className={`${container} grid items-center gap-12 pb-24 pt-10 max-[960px]:min-h-0 max-[960px]:grid-cols-1 max-[960px]:gap-12 max-[760px]:pb-[68px] max-[760px]:pt-[68px] min-[961px]:min-h-[calc(100vh-80px)] min-[961px]:grid-cols-[1.1fr_0.9fr]`}
    >
      <motion.div variants={stack} initial="hidden" animate="show">
        <motion.span variants={item} className={badge}>
          <i className="inline-block h-[7px] w-[7px] shrink-0 animate-[pulse_2.5s_ease-in-out_infinite] rounded-full bg-accent-2 shadow-[0_0_10px_var(--accent-2)]" />{" "}
          WEB DEVELOPER
        </motion.span>

        <motion.h1
          variants={item}
          className="mb-3.5 mt-[22px] font-heading text-[clamp(2.4rem,6vw,4rem)] font-bold leading-[1.05] tracking-[-0.045em] max-[760px]:text-[clamp(2rem,9vw,2.9rem)] max-[400px]:text-[1.9rem]"
        >
          Hi, I'm <span className={grad}>Meng Chantrakboth.</span>
        </motion.h1>

        <motion.h2
          variants={item}
          className="font-heading text-[clamp(1.05rem,2.2vw,1.35rem)] font-medium leading-[1.4] text-ink opacity-85"
        >
          Computer Science Student &amp; Web Developer
        </motion.h2>

        <motion.p
          variants={item}
          className="mt-4 max-w-[520px] font-body text-[1.02rem] leading-[1.85] text-muted max-[760px]:text-[0.95rem]"
        >
          I'm a Computer Science student at the Royal University of Phnom Penh
          with a passion for web development and software engineering. I enjoy
          building responsive, user-friendly interfaces with React.js, creating
          RESTful APIs, designing databases, and developing reliable
          applications using Laravel, Java, and Spring Boot. I like analyzing
          problems and breaking complex tasks into clear, practical solutions.
          Through group and individual projects, including point-of-sale,
          e-commerce, and booking systems, I've been practicing how to connect
          the frontend, backend, and database into complete applications.
          Currently, I'm expanding my knowledge of web architecture, database
          optimization, and modern software development practices.
        </motion.p>

        <motion.div variants={item} className={btnRow}>
          <Magnetic>
            <a href="#contact" className={btnPrimary}>
              LET'S TALK
            </a>
          </Magnetic>

          <Magnetic>
            <a href="#portfolio" className={btnGhost}>
              VIEW MY WORK
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.div
        className="relative grid place-items-center p-6 pr-0 pt-6 max-[760px]:min-h-[350px] max-[760px]:pr-[18px] max-[960px]:min-h-[400px] min-[961px]:min-h-0"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.3 }}
      >
        <span className="absolute aspect-square w-[78%] rounded-full bg-[radial-gradient(circle,var(--visual-glow-a),var(--visual-glow-b)_50%,transparent_70%)] blur-[28px]" />

        <div className="animate-[floatY_6s_ease-in-out_infinite]">
          <Avatar side="right" />
        </div>

        {techs.map(([Icon, name, pos]) => (
          <span
            key={name}
            className={`${techBase} ${pos}`}
            title={name}
            aria-label={name}
          >
            <Icon size={22} />
          </span>
        ))}
      </motion.div>
    </section>
  );
}
