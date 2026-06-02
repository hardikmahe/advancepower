import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Clock, Briefcase, ChevronDown, ChevronUp,
  Users, TrendingUp, Shield, Award, ArrowRight, ArrowLeft,
  Upload, CheckCircle, Send, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { trpc } from "@/lib/trpc";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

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

/* ─── Job Card ─────────────────────────────────────────────────────── */
function JobCard({ job, onApply }: { job: typeof openings[0]; onApply: (title: string) => void }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white hover:bg-gray-50/50 transition-colors duration-300 shadow-sm">
      <button
        className="w-full text-left p-6 flex items-start justify-between gap-4"
        onClick={() => setExpanded((v) => !v)}
      >
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-xs font-semibold tracking-widest uppercase text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
              {job.department}
            </span>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
              {job.experience}
            </span>
          </div>
          <h3 className="text-lg font-bold text-black mb-3">{job.title}</h3>
          <div className="flex flex-wrap gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-red-600" /> {job.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-red-600" /> {job.type}
            </span>
            <span className="flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-red-600" /> {job.experience}
            </span>
          </div>
        </div>
        <div className="mt-1 text-gray-400 flex-shrink-0">
          {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-gray-200 pt-5">
              <p className="text-gray-600 mb-5 leading-relaxed">{job.description}</p>
              <h4 className="text-sm font-semibold text-black mb-3">Requirements</h4>
              <ul className="space-y-2 mb-6">
                {job.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-1.5 flex-shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
              <Button
                className="bg-red-600 hover:bg-red-700 text-white gap-2"
                onClick={(e) => { e.stopPropagation(); onApply(job.title); }}
              >
                Apply Now <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Application Modal ────────────────────────────────────────────── */
function ApplicationModal({
  position,
  onClose,
}: {
  position: string;
  onClose: () => void;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position,
    coverLetter: "",
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const applyMutation = trpc.careers.submitApplication.useMutation({
    onSuccess: () => {
      setSubmitted(true);
    },
    onError: (err: { message?: string }) => {
      setError(err.message || "Something went wrong. Please try again.");
    },
  });

  const fileToBase64 = useCallback((file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        const base64 = result.split(",")[1] || result;
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    let resumeBase64: string | undefined;
    let resumeFileName: string | undefined;
    let resumeMimeType: string | undefined;

    if (resumeFile) {
      if (resumeFile.size > 5 * 1024 * 1024) {
        setError("Resume file must be under 5MB.");
        return;
      }
      resumeBase64 = await fileToBase64(resumeFile);
      resumeFileName = resumeFile.name;
      resumeMimeType = resumeFile.type;
    }

    applyMutation.mutate({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      position: formData.position,
      coverLetter: formData.coverLetter || undefined,
      resumeBase64,
      resumeFileName,
      resumeMimeType,
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        {/* Modal */}
        <motion.div
          className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white border border-gray-200 rounded-2xl shadow-2xl"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors z-10"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>

          <div className="p-6 sm:p-8">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-black mb-3">Application Submitted!</h3>
                <p className="text-gray-600 max-w-md mx-auto mb-6">
                  Thank you for applying. Your application has been sent to our HR team at info@apcpl.com. We will review it and get back to you soon.
                </p>
                <Button
                  variant="outline"
                  className="border-gray-300 text-black hover:bg-gray-100"
                  onClick={onClose}
                >
                  Close
                </Button>
              </motion.div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-black mb-1">
                  Apply for: {position}
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  Fill out the form below. Your application will be sent to info@apcpl.com.
                </p>

                {error && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30 transition-all text-sm"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30 transition-all text-sm"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30 transition-all text-sm"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Position</label>
                      <select
                        required
                        value={formData.position}
                        onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-black focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30 transition-all text-sm"
                      >
                        <option value="">Select a position</option>
                        {openings.map((o) => (
                          <option key={o.id} value={o.title}>{o.title}</option>
                        ))}
                        <option value="General Application">General Application</option>
                      </select>
                    </div>
                  </div>

                  {/* Resume Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Resume / CV</label>
                    <label className="flex items-center justify-center gap-3 w-full px-4 py-4 bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-red-400 hover:bg-red-50/30 transition-all">
                      <Upload className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-500 text-sm">
                        {resumeFile ? resumeFile.name : "PDF, DOC, or DOCX (max 5MB)"}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                      />
                    </label>
                  </div>

                  {/* Cover Letter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Cover Letter (Optional)</label>
                    <textarea
                      value={formData.coverLetter}
                      onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30 transition-all resize-none text-sm"
                      placeholder="Tell us why you'd be a great fit..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={applyMutation.isPending || !formData.name || !formData.email || !formData.phone || !formData.position}
                    className="w-full bg-red-600 hover:bg-red-700 text-white py-2.5 gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {applyMutation.isPending ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Submitting...
                      </span>
                    ) : (
                      <>
                        Submit Application <Send className="w-4 h-4" />
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-gray-400 text-center">
                    Your application will be sent to info@apcpl.com
                  </p>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Careers Page ─────────────────────────────────────────────────── */
export default function Careers() {
  const [applyPosition, setApplyPosition] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-white text-black">
      <Header />

      {/* Hero Banner */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-50/60 to-transparent" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-100/40 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-black mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Home</span>
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-red-600 mb-4">
              Join Our Team
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-black">
              Careers at{" "}
              <span className="text-red-600">APCPL</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl">
              Be part of a 29-year legacy of engineering excellence. We are always looking for
              passionate professionals who want to shape India's power infrastructure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {perks.map((perk, i) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
                className="p-6 rounded-2xl bg-white border border-gray-200 hover:border-red-300 transition-colors duration-300 text-center shadow-sm"
              >
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <perk.icon className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="font-bold text-black mb-2">{perk.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{perk.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-black mb-6">Current Openings</h2>
          <div className="space-y-4">
            {openings.map((job) => (
              <JobCard key={job.id} job={job} onApply={(title) => setApplyPosition(title)} />
            ))}
          </div>
        </div>
      </section>

      {/* General Application CTA */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-2xl bg-gradient-to-r from-red-50 to-red-100/50 border border-red-200 text-center">
            <h3 className="text-xl font-bold text-black mb-3">Don't see the right role?</h3>
            <p className="text-gray-600 mb-6 max-w-lg mx-auto">
              We're always looking for talented individuals. Send us a general application and we'll keep your profile on file.
            </p>
            <Button
              className="bg-red-600 hover:bg-red-700 text-white gap-2"
              onClick={() => setApplyPosition("General Application")}
            >
              Submit General Application <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Life at APCPL Stats */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Team Members", value: "500+" },
              { label: "Years of Excellence", value: "29+" },
              { label: "Cities with Presence", value: "12+" },
              { label: "Employee Retention", value: "92%" },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-4 rounded-xl bg-gray-50 border border-gray-200">
                <div className="text-2xl font-bold text-red-600 mb-1">{stat.value}</div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HR Contact */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-gray-500 mb-1">HR Contact</p>
          <a
            href="mailto:info@apcpl.com"
            className="text-red-600 font-semibold hover:underline"
          >
            info@apcpl.com
          </a>
        </div>
      </section>

      <Footer />

      {/* Application Modal — only shows when Apply Now is clicked */}
      <AnimatePresence>
        {applyPosition && (
          <ApplicationModal
            position={applyPosition}
            onClose={() => setApplyPosition(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
