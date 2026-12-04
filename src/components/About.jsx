import { motion } from 'framer-motion';
import { BookOpen, FlaskConical, Lightbulb } from 'lucide-react';
import { ABOUT_PARAGRAPHS, PERSONAL_INFO } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const MINDSET_PILLARS = [
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    text: 'Strengthening foundations in Software Engineering and AI every day.',
  },
  {
    icon: FlaskConical,
    title: 'Practical Experimentation',
    text: 'Exploring datasets, algorithms, and deep learning workflows hands-on.',
  },
  {
    icon: Lightbulb,
    title: 'Intelligent Solutions',
    text: 'Aiming to turn curiosity into technology that solves real-world problems.',
  },
];

function NeuralIllustration() {
  const layers = [
    [70, 140, 210],
    [50, 110, 170, 230],
    [80, 140, 200],
    [110, 170],
  ];
  const xCoords = [55, 145, 235, 325];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl shadow-zinc-950/5 dark:shadow-black/30">
      <div className="relative flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4 mb-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-400 dark:bg-zinc-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-900 dark:bg-zinc-200" />
        </div>
        <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          Neural Architecture
        </span>
      </div>

      {/* Monochrome SVG Neural Graph */}
      <svg
        viewBox="0 0 380 270"
        className="w-full h-auto text-zinc-900 dark:text-zinc-100"
        role="img"
        aria-label="Abstract neural network illustration representing AI and Machine Learning"
      >
        {/* Connections */}
        {layers.slice(0, -1).map((layer, lIdx) =>
          layer.map((y1, nIdx) =>
            layers[lIdx + 1].map((y2, nextIdx) => (
              <motion.line
                key={`${lIdx}-${nIdx}-${nextIdx}`}
                x1={xCoords[lIdx]}
                y1={y1}
                x2={xCoords[lIdx + 1]}
                y2={y2}
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1.4"
                initial={{ pathLength: 0, opacity: 0.2 }}
                whileInView={{ pathLength: 1, opacity: 0.7 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: lIdx * 0.15 }}
              />
            )),
          ),
        )}

        {/* Nodes */}
        {layers.map((layer, lIdx) =>
          layer.map((y, nIdx) => (
            <g key={`node-${lIdx}-${nIdx}`}>
              <motion.circle
                cx={xCoords[lIdx]}
                cy={y}
                r="14"
                className="fill-zinc-50 dark:fill-zinc-950 stroke-zinc-400 dark:stroke-zinc-600"
                strokeWidth="2"
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.1 + lIdx * 0.12 + nIdx * 0.04 }}
              />
              <circle
                cx={xCoords[lIdx]}
                cy={y}
                r="4.5"
                className="fill-zinc-900 dark:fill-zinc-100"
              />
            </g>
          )),
        )}

        {/* Layer Captions */}
        <text x="55" y="256" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400" fontSize="10" fontFamily="monospace">
          Data
        </text>
        <text x="145" y="256" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400" fontSize="10" fontFamily="monospace">
          Features
        </text>
        <text x="235" y="256" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400" fontSize="10" fontFamily="monospace">
          Layers
        </text>
        <text x="325" y="256" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400" fontSize="10" fontFamily="monospace">
          Insight
        </text>
      </svg>

      {/* Bottom meta bar */}
      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-zinc-200 dark:border-zinc-800 pt-4 text-xs">
        <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950 px-3 py-2.5 border border-zinc-200 dark:border-zinc-800">
          <p className="text-zinc-500 dark:text-zinc-400">University</p>
          <p className="font-semibold text-zinc-900 dark:text-white mt-0.5 truncate">
            {PERSONAL_INFO.university}
          </p>
        </div>
        <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950 px-3 py-2.5 border border-zinc-200 dark:border-zinc-800">
          <p className="text-zinc-500 dark:text-zinc-400">Department</p>
          <p className="font-semibold text-zinc-900 dark:text-white mt-0.5">
            {PERSONAL_INFO.department}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28 overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Introduction"
          title="About Me"
          subtitle="Combining Software Engineering fundamentals with a deep curiosity for Artificial Intelligence and Machine Learning."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Abstract AI Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <NeuralIllustration />
          </motion.div>

          {/* Bio & Mindset Cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl shadow-zinc-950/5 dark:shadow-black/30">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className={`leading-relaxed ${
                    index === 0
                      ? 'text-lg sm:text-xl font-medium text-zinc-950 dark:text-white'
                      : 'text-base sm:text-[17px] text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {MINDSET_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-zinc-400 dark:hover:border-zinc-600"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 mb-3">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-bold text-zinc-950 dark:text-white">{pillar.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {pillar.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
