"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FeatureCard } from "@/components/FeatureCard";
import { Testimonials } from "@/components/Testimonials";
import { Check, Car, Factory, Gauge, Layers, LineChart, ShieldCheck, Workflow } from "lucide-react";

export default function Page() {
  return (
    <div>
      <Header />

      <main>
        {/* Hero */}
        <section className="container pt-16 md:pt-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 text-brand-700 px-3 py-1 text-xs font-medium">Automation for SMB manufacturers</div>
              <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight">Increase throughput. Reduce scrap. Automate with confidence.</h1>
              <p className="mt-4 text-gray-600 text-lg">We design, deploy, and maintain practical automation tailored to small and mid-sized manufacturing?without the complexity and cost of enterprise systems.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#consult" className="btn btn-primary">Book a 30?min consult</a>
                <a href="#solutions" className="btn btn-outline">Explore solutions</a>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-6 text-sm text-gray-700">
                <div><div className="text-2xl font-semibold">28%</div><div className="text-gray-500">avg throughput gain</div></div>
                <div><div className="text-2xl font-semibold"><span className="align-top">?</span>6 wks</div><div className="text-gray-500">typical time-to-value</div></div>
                <div><div className="text-2xl font-semibold">5 mo</div><div className="text-gray-500">median payback</div></div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-brand-200/60 via-white to-brand-50 border border-brand-200/40 p-6 shadow-lg">
                <div className="grid grid-cols-2 gap-4 h-full">
                  <Panel title="PLC Upgrades" icon={<Gauge className="h-4 w-4" />} items={["Allen?Bradley", "Siemens", "Beckhoff"]} />
                  <Panel title="Robotics" icon={<Workflow className="h-4 w-4" />} items={["Collaborative cells", "Vision?guided pick", "Palletizing"]} />
                  <Panel title="MES & Traceability" icon={<Layers className="h-4 w-4" />} items={["Serial capture", "Quality gates", "Paperless work"]} />
                  <Panel title="Safety & Standards" icon={<ShieldCheck className="h-4 w-4" />} items={["ANSI/RIA", "CE/UL", "Lockout"]} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section className="container mt-20" id="solutions">
          <h2 className="section-title">Solutions built for real factories</h2>
          <p className="section-subtitle mt-3">From targeted upgrades to turnkey cells, we focus on value you can measure.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <FeatureCard icon={<Workflow />} title="Turnkey automation cells">
              Palletizing, machine tending, screwdriving, inspection, and more. Delivered with documentation and training.
            </FeatureCard>
            <FeatureCard icon={<Gauge />} title="Controls modernization">
              PLC migrations, HMI redesigns, network hardening, and standardized code libraries across lines and plants.
            </FeatureCard>
            <FeatureCard icon={<LineChart />} title="Data & MES light">
              Practical traceability, dashboards, and WIP tracking without enterprise bloat. Start small, scale as needed.
            </FeatureCard>
          </div>
        </section>

        {/* Industries */}
        <section className="container mt-20" id="industries">
          <h2 className="section-title">Industries we serve</h2>
          <p className="section-subtitle mt-3">We understand the constraints of smaller plants?limited downtime windows, tight budgets, and lean teams.</p>
          <div className="grid md:grid-cols-4 gap-4 mt-8 text-sm">
            <Industry label="Metal Fabrication" icon={<Factory className="h-4 w-4" />} />
            <Industry label="Plastics & Molding" icon={<Factory className="h-4 w-4" />} />
            <Industry label="Food & Beverage" icon={<Factory className="h-4 w-4" />} />
            <Industry label="Electronics Assembly" icon={<Factory className="h-4 w-4" />} />
            <Industry label="Automotive Tier 2/3" icon={<Car className="h-4 w-4" />} />
            <Industry label="Packaging" icon={<Factory className="h-4 w-4" />} />
            <Industry label="Consumer Goods" icon={<Factory className="h-4 w-4" />} />
            <Industry label="Industrial Equipment" icon={<Factory className="h-4 w-4" />} />
          </div>
        </section>

        {/* Process */}
        <section className="container mt-20" id="process">
          <h2 className="section-title">A clear, low?risk delivery process</h2>
          <div className="grid md:grid-cols-4 gap-6 mt-8">
            <Step n={1} title="Assessment" text="On?site walk?through, constraints, and success criteria. Clear scope only." />
            <Step n={2} title="Design" text="Layouts, cycle time model, and safety review. Fixed?price proposal." />
            <Step n={3} title="Build" text="Staged FAT, standard code library, and realistic operator training." />
            <Step n={4} title="Support" text="Run?at?rate, documentation, and guaranteed response SLAs." />
          </div>
        </section>

        <Testimonials />

        {/* CTA / Consult */}
        <section className="container mt-20" id="consult">
          <div className="rounded-2xl border border-gray-200 p-8 md:p-10 bg-gradient-to-br from-white via-white to-brand-50">
            <h3 className="text-2xl md:text-3xl font-semibold">Ready to explore an automation win?</h3>
            <p className="mt-2 text-gray-600">Book a free 30?minute discovery call. We?ll review your line, quantify ROI, and outline a practical path forward.</p>
            <form method="post" action="/api/contact" className="mt-6 grid md:grid-cols-3 gap-4">
              <input required name="name" placeholder="Your name" className="border border-gray-300 rounded-md px-3 py-3" />
              <input required name="email" type="email" placeholder="Email" className="border border-gray-300 rounded-md px-3 py-3" />
              <input required name="company" placeholder="Company" className="border border-gray-300 rounded-md px-3 py-3" />
              <input name="phone" placeholder="Phone (optional)" className="border border-gray-300 rounded-md px-3 py-3 md:col-span-1" />
              <input required name="topic" placeholder="Briefly describe your need" className="border border-gray-300 rounded-md px-3 py-3 md:col-span-2" />
              <button className="btn btn-primary md:col-span-3" type="submit">Request consult</button>
            </form>
            <p className="mt-3 text-xs text-gray-500">By submitting, you agree to be contacted about your request.</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function Panel({ title, icon, items }: { title: string; icon: React.ReactNode; items: string[] }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white/80 p-4">
      <div className="flex items-center gap-2 text-sm font-medium">
        <span className="text-brand-700">{icon}</span>
        {title}
      </div>
      <ul className="mt-3 space-y-2 text-sm text-gray-600">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <Check className="h-4 w-4 text-brand-600" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Industry({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2">
      <span className="text-brand-700">{icon}</span>
      <span>{label}</span>
    </div>
  );
}

function Step({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <div className="rounded-xl border border-gray-200 p-6 bg-white">
      <div className="h-8 w-8 rounded-full bg-brand-600 text-white grid place-items-center font-semibold">{n}</div>
      <div className="mt-3 font-semibold">{title}</div>
      <div className="mt-1 text-sm text-gray-600 leading-6">{text}</div>
    </div>
  );
}
