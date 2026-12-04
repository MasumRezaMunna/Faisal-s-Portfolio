import { motion } from 'framer-motion';
import { BookOpen, FlaskConical, Lightbulb } from 'lucide-react';
import { ABOUT_PARAGRAPHS, PERSONAL_INFO } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const MINDSET_PILLARS = [
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    text: 'Strengthening foundations in Software Engineering and AI every day.',
    color: 'text-blue-600 bg-blue-500/10 border-blue-500/20',
  },
  {
    icon: FlaskConical,
    title: 'Practical Experimentation',
    text: 'Exploring datasets, algorithms, and deep learning workflows hands-on.',
    color: 'text-purple-600 bg-purple-500/10 border-purple-500/20',
  },
  {
    icon: Lightbulb,
    title: 'Intelligent Solutions',
    text: 'Aiming to turn curiosity into technology that solves real-world problems.',
    color: 'text-cyan-600 bg-cyan-500/10 border-cyan-500/20',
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
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br from-[#0A132C] via-[#101C42] to-[#1A1344] p-6 sm:p-8 shadow-2xl shadow-blue-950/15">
      {/* Subtle glow orbs inside illustration */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-cyan-400/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-pink-500/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between border-b border-white/10 pb-4 mb-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-pink-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
        </div>
        <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-300/90">
          Neural Architecture
        </span>
      </div>

      {/* SVG Neural Graph */}
      <svg
        viewBox="0 0 380 270"
        className="w-full h-auto"
        role="img"
        aria-label="Abstract neural network illustration representing AI and Machine Learning"
      >
        <defs>
          <linearGradient id="synapse-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#A855F7" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#EC4899" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="node-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>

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
                stroke="url(#synapse-grad)"
                strokeWidth="1.4"
                initial={{ pathLength: 0, opacity: 0.25 }}
                whileInView={{ pathLength: 1, opacity: 0.75 }}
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
                fill="#0F172A"
                stroke="url(#node-grad)"
                strokeWidth="2.2"
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.1 + lIdx * 0.12 + nIdx * 0.04 }}
              />
              <circle
                cx={xCoords[lIdx]}
                cy={y}
                r="4.5"
                fill={lIdx === 3 ? '#F472B6' : lIdx === 0 ? '#22D3EE' : '#A78BFA'}
              />
            </g>
          )),
        )}

        {/* Layer Captions */}
        <text x="55" y="256" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
          Data
        </text>
        <text x="145" y="256" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
          Features
        </text>
        <text x="235" y="256" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
          Layers
        </text>
        <text x="325" y="256" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
          Insight
        </text>
      </svg>

      {/* Bottom meta bar */}
      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs">
        <div className="rounded-xl bg-white/[0.05] px-3 py-2.5 border border-white/10">
          <p className="text-slate-400">University</p>
          <p className="font-semibold text-white mt-0.5 truncate">{PERSONAL_INFO.university}</p>
        </div>
        <div className="rounded-xl bg-white/[0.05] px-3 py-2.5 border border-white/10">
          <p className="text-slate-400">Department</p>
          <p className="font-semibold text-cyan-300 mt-0.5">{PERSONAL_INFO.department}</p>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-slate-50 via-blue-50/40 to-white text-slate-900 overflow-hidden"
    >
      {/* Light AI coordinate grid */}
      <div className="bg-neural-grid-light pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Subtle colorful light-surface glows */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-blue-400/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-purple-400/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Introduction"
          title="About Me"
          subtitle="Combining Software Engineering fundamentals with a deep curiosity for Artificial Intelligence and Machine Learning."
          light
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
            <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-white/85 p-6 sm:p-8 shadow-xl shadow-slate-200/60 backdrop-blur-md">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className={`leading-relaxed ${
                    index === 0
                      ? 'text-lg sm:text-xl font-medium text-slate-800'
                      : 'text-base sm:text-[17px] text-slate-600'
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
                    className="group rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-blue-300/80"
                  >
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${pillar.color} mb-3`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">{pillar.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{pillar.text}</p>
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
