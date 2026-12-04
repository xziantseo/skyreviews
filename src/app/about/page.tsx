import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Skystates LLC | Mission, Training & SkyReviews Hub",
  description:
    "Learn about Skystates LLC (founded 2019), live 8-10 student cohorts, Everett WA headquarters, and how SkyReviews publishes verified Skystates reviews.",
  alternates: { canonical: "https://skyreviews.us/about" },
};

const values = [
  {
    title: "Career-First Learning",
    description:
      "Every learning path is designed around real hiring expectations, not just theory.",
  },
  {
    title: "Mentorship That Scales",
    description:
      "Learners get practical guidance from people who have built products and teams.",
  },
  {
    title: "Community and Accountability",
    description:
      "Progress accelerates when learners build in public, collaborate, and support each other.",
  },
  {
    title: "Outcome Transparency",
    description:
      "We focus on measurable growth: skills, confidence, interviews, and career progression.",
  },
];

const milestones = [
  "Discover: identify your target role and skill gap.",
  "Build: complete practical projects mapped to real job scenarios.",
  "Showcase: publish a portfolio and tell your professional story.",
  "Launch: prepare for interviews and transition into a tech role.",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen font-sans antialiased text-slate-200">
      
      {/* Immersive Hero */}
      <section className="relative overflow-hidden bg-transparent pt-24 pb-20 lg:pt-32 lg:pb-28">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/4 w-1/2 h-full bg-blue-600/10 blur-[120px] rounded-full rotate-12" />
          <div className="absolute -bottom-1/2 -right-1/4 w-1/2 h-full bg-indigo-600/10 blur-[120px] rounded-full -rotate-12" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-1/3 h-1/3 bg-cyan-500/5 blur-[100px] rounded-full" />
        </div>

        <div className="container relative z-10 mx-auto px-4 text-center max-w-3xl space-y-6">
          <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
            About Sky States
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1]">
            About Skystates LLC:{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Building Tech Careers Since 2019
            </span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            SkyReviews.us is the official student reviews, podcasts, and alumni outcomes hub managed by Skystates LLC (headquartered at 1316 Wall St, Suite 2C, Everett, WA 98201, with in-person Seattle-area labs and live global cohorts).
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 container mx-auto px-4 max-w-6xl">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border border-white/10 bg-slate-900/40 backdrop-blur-md rounded-3xl overflow-hidden">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-blue-400">5,000+</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-300">Careers accelerated across Data, AI, Cloud, and Security.</CardContent>
            </Card>

            <Card className="border border-white/10 bg-slate-900/40 backdrop-blur-md rounded-3xl overflow-hidden">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-blue-400">140%</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-300">Average salary lift reported by transitioning graduates.</CardContent>
            </Card>

            <Card className="border border-white/10 bg-slate-900/40 backdrop-blur-md rounded-3xl overflow-hidden">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-blue-400">96%</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-300">Placement rate with 1-on-1 career mentorship.</CardContent>
            </Card>

            <Card className="border border-white/10 bg-slate-900/40 backdrop-blur-md rounded-3xl overflow-hidden">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-blue-400">250+</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-300">Hiring partners and industry collaborators.</CardContent>
            </Card>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-2">
            <Card className="h-full border border-white/10 bg-slate-900/40 backdrop-blur-md rounded-3xl overflow-hidden">
              <CardHeader>
                <h2 className="text-2xl font-bold text-white">Our Core Philosophy &amp; Training Standards</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                {values.map((value) => (
                  <div key={value.title} className="rounded-xl border border-white/5 bg-slate-950/40 p-4">
                    <h3 className="font-semibold text-white">{value.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">{value.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="h-full border border-white/10 bg-slate-900/40 backdrop-blur-md rounded-3xl overflow-hidden">
              <CardHeader>
                <h2 className="text-2xl font-bold text-white">How Skystates LLC Supports Your Career Transition</h2>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3">
                  {milestones.map((step) => (
                    <li key={step} className="flex items-start gap-3 rounded-xl border border-white/5 bg-slate-950/40 p-4">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                        {milestones.indexOf(step) + 1}
                      </span>
                      <span className="text-sm text-slate-300">{step}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </div>

          {/* Section 3: What Skystates LLC Is — And Is Not */}
          <div className="mt-12 bg-slate-900/40 border border-white/10 backdrop-blur-md rounded-3xl p-8 md:p-10 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center">
              What Skystates LLC Is — And Is Not
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/20 p-6 space-y-3">
                <h3 className="text-lg font-bold text-emerald-400">What We Are</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Live instructor-led cohorts (8-10 candidates per batch), lifetime recorded lecture &amp; doubt-session access, US-registered (we explicitly do NOT collect SSNs), and direct team support ((888) 810-2434 / support@skystates.us).
                </p>
              </div>
              <div className="rounded-2xl border border-rose-500/20 bg-rose-950/20 p-6 space-y-3">
                <h3 className="text-lg font-bold text-rose-400">What We Are Not</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Not a pre-recorded video library, not a certification mill, and not a get-rich-quick scheme.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Voices Behind the Outcomes */}
      <section className="py-16 md:py-20 bg-transparent border-t border-white/10 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-10 left-10 w-32 h-32 bg-blue-600 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-indigo-600 rounded-full blur-3xl" />
        </div>

        <div className="container relative z-10 mx-auto max-w-4xl text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">Explore Verified Skystates Reviews &amp; Alumni Stories</h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Read Sky state reviews and watch graduate podcasts to see how learners transition into Data, AI, Cloud, and Security roles.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-blue-700 hover:bg-blue-50 font-semibold px-8 py-4 rounded-xl shadow-md">
              <Link href="/success-stories">Explore Success Stories</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-700 font-semibold px-8 py-4 rounded-xl">
              <Link href="/podcasts">Watch Podcasts</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-700 font-semibold px-8 py-4 rounded-xl">
              <Link href="/reviews/sky-states">Read Skystates Reviews</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
