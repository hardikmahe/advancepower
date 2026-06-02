import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Clock, Briefcase, ChevronDown, ChevronUp,
  Users, TrendingUp, Shield, Award, ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextReveal, ZoomReveal, FadeInStagger, HorizontalSlide } from "@/components/animations/ScrollAnimations";

const openings = [
  {
    id: 1,
    title: "Senior Electrical Design Engineer",
    department: "Engineering",
    location: "Noida, UP",
    type: "Full-time",
    experience: "5–8 years",
    description:
      "Design and develop HT/LT switchgear panels, busducts, and rising mains systems. Collaborate with cross-functional teams to deliver customized power solutions for Fortune 500 clients.",
    requirements: [
      "B.E./B.Tech in Electrical Engineering",
      "Experience with AutoCAD Electrical / EPLAN",
      "Knowledge of IS/IEC standards for switchgear",
      "Strong problem-solving and communication skills",
    ],
  },
  {
    id: 2,
    title: "Production Supervisor – Panel Shop",
    department: "Manufacturing",
    location: "Noida, UP",
    type: "Full-time",
    experience: "4–6 years",
    description:
      "Oversee daily panel assembly and wiring operations, ensuring quality standards and delivery timelines. Lead a team of technicians in a state-of-the-art manufacturing facility.",
    requirements: [
      "Diploma/B.E. in Electrical Engineering",
      "Experience in LT/HT panel manufacturing",
      "Knowledge of ISO 9001 quality systems",
      "Leadership and team management skills",
    ],
  },
  {
    id: 3,
    title: "Quality Assurance Engineer",
    department: "Quality",
    location: "Noida, UP",
    type: "Full-time",
    experience: "3–5 years",
    description:
      "Implement and maintain quality management systems. Conduct inspections, testing, and audits to ensure products meet IS/IEC standards and customer specifications.",
    requirements: [
      "B.E./B.Tech in Electrical Engineering",
      "Familiarity with ISO 9001, ISO 14001, ISO 45001",
      "Experience with electrical testing equipment",
      "Attention to detail and analytical mindset",
    ],
  },
  {
    id: 4,
    title: "Business Development Manager",
    department: "Sales",
    location: "Delhi NCR / Pan India",
    type: "Full-time",
    experience: "6–10 years",
    description:
      "Drive revenue growth by identifying and developing new business opportunities in the power infrastructure sector. Build relationships with key accounts across defence, railways, and industrial segments.",
    requirements: [
      "MBA / B.E. in Electrical Engineering",
      "Proven track record in B2B industrial sales",
      "Network in PSU / defence / infrastructure sectors",
      "Excellent negotiation and presentation skills",
    ],
  },
  {
    id: 5,
    title: "Graduate Engineer Trainee",
    department: "Engineering",
    location: "Noida, UP",
    type: "Full-time",
    experience: "0–1 year (Fresher)",
    description:
      "Join our structured GET programme and rotate through Design, Manufacturing, Quality, and Projects over 12 months. Build a strong foundation in industrial power systems.",
    requirements: [
      "B.E./B.Tech in Electrical Engineering (2024/2025 batch)",
      "Strong fundamentals in power systems",
      "Eagerness to learn and grow",
      "Good communication skills",
    ],
  },
];

const perks = [
  { icon: TrendingUp, title: "Career Growth", desc: "Structured learning paths and fast-track promotions for high performers." },
  { icon: Shield, title: "Job Security", desc: "29+ years of stable operations with a diverse blue-chip client base." },
  { icon: Users, title: "Collaborative Culture", desc: "Work alongside experienced engineers on landmark national projects." },
  { icon: Award, title: "Recognition", desc: "Performance bonuses, awards, and recognition programmes throughout the year." },
];

function JobCard({ job, index }: { job: typeof openings[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <FadeInStagger index={index} staggerDelay={0.08}>
      <div className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.03] hover:bg-white/[0.06] transition-colors duration-300">
        {/* Header row */}
        <button
          className="w-full text-left p-6 flex items-start justify-between gap-4"
          onClick={() => setExpanded((v) => !v)}
        >
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-semibold tracking-widest uppercase text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                {job.department}
              </span>
              <span className="text-xs text-muted-foreground bg-white/5 px-2 py-0.5 rounded-full">
                {job.experience}
              </span>
            </div>
            <h3 className="text-lg font-bold text-foreground mb-3">{job.title}</h3>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-accent" /> {job.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-accent" /> {job.type}
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-accent" /> {job.experience}
              </span>
            </div>
          </div>
          <div className="mt-1 text-muted-foreground flex-shrink-0">
            {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </button>

        {/* Expandable details */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6 border-t border-white/10 pt-5">
                <p className="text-muted-foreground mb-5 leading-relaxed">{job.description}</p>
                <h4 className="text-sm font-semibold text-foreground mb-3">Requirements</h4>
                <ul className="space-y-2 mb-6">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                      {req}
                    </li>
                  ))}
                </ul>
                <Button
                  className="bg-accent hover:bg-accent/90 text-white gap-2"
                  onClick={() => {
                    const el = document.getElementById("contact");
                    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
                  }}
                >
                  Apply Now <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </FadeInStagger>
  );
}

export default function CareersSection() {
  return (
    <section id="careers" className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <TextReveal>
            <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-accent mb-4">
              Join Our Team
            </span>
          </TextReveal>
          <TextReveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Build Your Career at{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-red-400">
                APCPL
              </span>
            </h2>
          </TextReveal>
          <TextReveal delay={0.2}>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Be part of a 29-year legacy of engineering excellence. We are always looking for
              passionate professionals who want to shape India's power infrastructure.
            </p>
          </TextReveal>
        </div>

        {/* Perks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {perks.map((perk, i) => (
            <ZoomReveal key={perk.title} delay={i * 0.1}>
              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-accent/30 transition-colors duration-300 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <perk.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{perk.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{perk.desc}</p>
              </div>
            </ZoomReveal>
          ))}
        </div>

        {/* Two-column layout: openings + sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Job listings */}
          <div className="lg:col-span-2 space-y-4">
            <TextReveal>
              <h3 className="text-2xl font-bold text-foreground mb-6">Current Openings</h3>
            </TextReveal>
            {openings.map((job, i) => (
              <JobCard key={job.id} job={job} index={i} />
            ))}
          </div>

          {/* Sidebar CTA */}
          <HorizontalSlide direction="right" delay={0.2}>
            <div className="sticky top-28 space-y-6">
              {/* General application */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-accent/20 to-red-900/20 border border-accent/20">
                <h4 className="font-bold text-foreground mb-2">Don't see your role?</h4>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  We're always open to talented individuals. Send us your CV and we'll reach out
                  when the right opportunity arises.
                </p>
                <Button
                  className="w-full bg-accent hover:bg-accent/90 text-white gap-2"
                  onClick={() => {
                    const el = document.getElementById("contact");
                    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
                  }}
                >
                  Send Your CV <ArrowRight className="w-4 h-4" />
                </Button>
              </div>

              {/* Stats */}
              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10">
                <h4 className="font-bold text-foreground mb-4">Life at APCPL</h4>
                <div className="space-y-4">
                  {[
                    { label: "Team Members", value: "500+" },
                    { label: "Years of Excellence", value: "29+" },
                    { label: "Cities with Presence", value: "12+" },
                    { label: "Employee Retention", value: "92%" },
                  ].map((stat) => (
                    <div key={stat.label} className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">{stat.label}</span>
                      <span className="font-bold text-accent">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact HR */}
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
                <p className="text-sm text-muted-foreground mb-1">HR Contact</p>
                <a
                  href="mailto:hr@apcpl.com"
                  className="text-accent font-semibold hover:underline text-sm"
                >
                  hr@apcpl.com
                </a>
              </div>
            </div>
          </HorizontalSlide>
        </div>
      </div>
    </section>
  );
}
