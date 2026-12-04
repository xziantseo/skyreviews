import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Database, Terminal, Shield, Bot, ShieldAlert, Layers, CheckCircle2, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Skystates LLC Learning Roadmaps | AI, Data, Cloud & Security",
  description:
    "Explore Skystates LLC career roadmaps for Data Science & AI, Cybersecurity, DevOps, Agentic AI, and Multi-Model AI, paired with verified Skystates reviews.",
  alternates: { canonical: "https://skyreviews.us/roadmaps" },
};

const ROADMAPS = [
  {
    title: "Data Science & AI Roadmap (6 Months)",
    icon: Database,
    description: "6-Month Live Track • Microsoft DP-900 Voucher. Master Python, BI, Machine Learning, NLP, Generative AI, and MLOps.",
    color: "from-blue-600/80 to-cyan-600/80",
    textColors: "text-blue-400",
    bgColors: "bg-blue-950/50 border border-blue-900/30",
    borderColors: "border-blue-900/40",
    steps: [
      { name: "1. Python, EDA & Statistics", desc: "Python programming, NumPy, Pandas, exploratory data analysis, and statistical foundations." },
      { name: "2. SQL, Power BI & Tableau", desc: "Relational database querying, data modeling, and interactive business intelligence dashboards." },
      { name: "3. Machine Learning, Deep Learning & NLP", desc: "Supervised/unsupervised models, neural networks, and natural language processing pipelines." },
      { name: "4. Generative AI, MLOps, Spark & DP-900", desc: "GenAI workflows, Kafka, Apache Spark, MLOps deployment, and Microsoft DP-900 certification." }
    ]
  },
  {
    title: "DevOps & Cloud Computing Roadmap (6 Months)",
    icon: Terminal,
    description: "6-Month Live Track • AZ-900 & DP-900 Vouchers. Automate infrastructure, Kubernetes, Terraform, and CI/CD pipelines.",
    color: "from-purple-600/80 to-indigo-600/80",
    textColors: "text-purple-400",
    bgColors: "bg-purple-950/50 border border-purple-900/30",
    borderColors: "border-purple-900/40",
    steps: [
      { name: "1. Linux, Git & Cloud Foundations (AWS & Azure)", desc: "Operating system internals, shell scripting, Git workflows, and AWS/Azure core services." },
      { name: "2. Docker & Kubernetes Orchestration", desc: "Containerizing applications, Dockerfiles, Kubernetes clusters, Helm, and service scaling." },
      { name: "3. Terraform IaC & Jenkins CI/CD", desc: "Infrastructure as Code with Terraform and automated build/deploy pipelines with Jenkins." },
      { name: "4. Monitoring (Prometheus/Grafana/ELK), DevSecOps & AZ-900/DP-900", desc: "Observability, security automation, and Microsoft AZ-900 & DP-900 certifications." }
    ]
  },
  {
    title: "Cybersecurity & Ethical Hacking Roadmap (6 Months)",
    icon: Shield,
    description: "6-Month Live Track • Microsoft SC-900 Voucher. Master ethical hacking, web app security, SOC operations, and incident response.",
    color: "from-rose-600/80 to-red-600/80",
    textColors: "text-rose-400",
    bgColors: "bg-rose-950/50 border border-rose-900/30",
    borderColors: "border-rose-900/40",
    steps: [
      { name: "1. Networking, Linux & Reconnaissance (Nmap/OSINT)", desc: "TCP/IP, subnetting, Linux security, passive OSINT, and active Nmap scanning." },
      { name: "2. Vulnerability Analysis & Web App Security (Nessus, OWASP Top 10, Burp Suite)", desc: "Vulnerability scanning with Nessus and web penetration testing with Burp Suite." },
      { name: "3. System Hacking, Metasploit & Wireless Security", desc: "Exploitation frameworks, privilege escalation, and wireless network auditing." },
      { name: "4. SOC Operations, Splunk, SC-900 & Security+ Alignment", desc: "SIEM log analysis in Splunk, incident response, Microsoft SC-900, and Security+." }
    ]
  },
  {
    title: "Agentic AI & Generative AI Roadmap (4-6 Months)",
    icon: Bot,
    description: "4-6 Month Live Track. Build autonomous AI agents, RAG pipelines, and production LLM applications.",
    color: "from-emerald-600/80 to-teal-600/80",
    textColors: "text-emerald-400",
    bgColors: "bg-emerald-950/50 border border-emerald-900/30",
    borderColors: "border-emerald-900/40",
    steps: [
      { name: "1. Generative AI, LLMs & Prompt Engineering", desc: "Foundation model architectures, structured prompting, and evaluation techniques." },
      { name: "2. AI Agents (ReAct), RAG & Vector Databases", desc: "Retrieval-Augmented Generation, embeddings, vector stores, and ReAct agent loops." },
      { name: "3. LangChain, LangGraph, CrewAI & AutoGen", desc: "Multi-agent orchestration, stateful workflows, tool calling, and memory." },
      { name: "4. FastAPI, Docker Cloud Deployment & AI Guardrails", desc: "Production API serving, containerization, safety guardrails, and observability." }
    ]
  },
  {
    title: "Cybersecurity with AI Roadmap (4-6 Months)",
    icon: ShieldAlert,
    description: "4-6 Month Live Track. Combine AI engineering with threat detection, agentic SOC automation, and LLM security.",
    color: "from-amber-600/80 to-orange-600/80",
    textColors: "text-amber-400",
    bgColors: "bg-amber-950/50 border border-amber-900/30",
    borderColors: "border-amber-900/40",
    steps: [
      { name: "1. Python & ML for Threat Detection (MITRE ATT&CK)", desc: "Anomaly detection, log classification, and mapping adversary tactics to MITRE ATT&CK." },
      { name: "2. RAG for Threat Intelligence & Security AI Agents", desc: "Building threat-intel knowledge bases and automated security triage agents." },
      { name: "3. Agentic SOC Automation (LangGraph & SIEM/SOAR)", desc: "Integrating LangGraph workflows with SIEM/SOAR pipelines for rapid response." },
      { name: "4. Securing LLMs (OWASP LLM Top 10, MITRE ATLAS & NIST AI RMF)", desc: "Prompt injection defense, red-teaming AI systems, and AI governance frameworks." }
    ]
  },
  {
    title: "Multi-Model AI Workspace Roadmap (6 Months)",
    icon: Layers,
    description: "6-Month Live Track. Architect unified workspaces routing across OpenAI, Claude, Gemini, and open-weight models.",
    color: "from-sky-600/80 to-indigo-600/80",
    textColors: "text-sky-400",
    bgColors: "bg-sky-950/50 border border-sky-900/30",
    borderColors: "border-sky-900/40",
    steps: [
      { name: "1. Multi-Model Benchmarking (OpenAI, Claude, Gemini & Open-Weight)", desc: "Evaluating latency, accuracy, and cost across frontier and open-weight LLMs." },
      { name: "2. Structured Prompting & Dynamic Model Routing", desc: "Schema-constrained outputs and intelligent request routing by task complexity." },
      { name: "3. Document RAG & n8n Workflow Automation", desc: "Multi-document retrieval pipelines and automated business workflows with n8n." },
      { name: "4. FastAPI Deployment, Cost Tracking & Capstone Dashboard", desc: "Full-stack AI workspace deployment, token/cost telemetry, and production capstone." }
    ]
  }
];

export default function RoadmapsPage() {
  return (
    <div className="min-h-screen bg-transparent py-12 md:py-20 px-4 text-slate-200">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
          </Link>
        </div>

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4">
            Skystates LLC Career Roadmaps:{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              AI, Data, Cloud &amp; Cybersecurity
            </span>
          </h1>
          <p className="text-xl text-slate-350 max-w-2xl mx-auto">
            Follow structured learning paths aligned with Skystates LLC&apos;s live 4-6 month programs and in-person Seattle/Everett workshops. Compare curricula and read Skystates reviews for each track.
          </p>
        </div>

        <div className="space-y-12">
          {ROADMAPS.map((roadmap, idx) => {
            const IconComponent = roadmap.icon;
            return (
              <div key={idx} className="bg-slate-900/40 border border-white/10 backdrop-blur-md rounded-2xl shadow-xl hover:shadow-2xl hover:border-white/20 transition-all duration-300 overflow-hidden">
                {/* Header */}
                <div className={`bg-gradient-to-r ${roadmap.color} p-6 md:p-8 text-white flex items-center gap-4`}>
                  <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">{roadmap.title}</h2>
                    <p className="text-white/95 mt-1 text-sm md:text-base max-w-2xl">{roadmap.description}</p>
                  </div>
                </div>

                {/* Timeline steps */}
                <div className="p-6 md:p-8">
                  <div className="relative border-l-2 border-dashed border-white/10 ml-4 md:ml-6 pl-6 md:pl-8 space-y-8">
                    {roadmap.steps.map((step, sIdx) => (
                      <div key={sIdx} className="relative group">
                        {/* Dot indicator */}
                        <div className={`absolute -left-[35px] md:-left-[43px] top-1.5 p-1 rounded-full bg-slate-950 border-2 ${roadmap.borderColors}`}>
                          <CheckCircle2 className={`w-5 h-5 ${roadmap.textColors}`} />
                        </div>
                        
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${roadmap.bgColors} ${roadmap.textColors}`}>
                              Phase {sIdx + 1}
                            </span>
                          </div>
                          <h3 className="text-lg font-bold text-white mt-1">{step.name}</h3>
                          <p className="text-slate-350 text-sm mt-1 leading-relaxed max-w-3xl">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <span className="text-sm text-slate-400">
                      Standard Program Track Duration: <strong className="text-white">12 - 24 Weeks</strong>
                    </span>
                    <Link
                      href="/student-reviews"
                      className={`inline-flex items-center text-sm font-semibold ${roadmap.textColors} hover:underline`}
                    >
                      See Student Reviews for this Track <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
