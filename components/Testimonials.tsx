export function Testimonials() {
  return (
    <section className="container mt-20" id="testimonials">
      <h2 className="section-title">Proven results, fast payback</h2>
      <p className="section-subtitle mt-3">We focus on measurable outcomes and realistic timelines for small and medium manufacturers.</p>

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <blockquote className="rounded-xl border border-gray-200 p-6 bg-white">
          <p className="text-gray-800">?Line throughput increased 28% within 6 weeks. The upgrade paid for itself in 5 months.?</p>
          <footer className="mt-4 text-sm text-gray-600">Operations Manager, Injection Molding</footer>
        </blockquote>
        <blockquote className="rounded-xl border border-gray-200 p-6 bg-white">
          <p className="text-gray-800">?Scrap reduced by 18% and operators love the new HMI. Maintenance calls dropped significantly.?</p>
          <footer className="mt-4 text-sm text-gray-600">Plant Supervisor, Metal Fabrication</footer>
        </blockquote>
        <blockquote className="rounded-xl border border-gray-200 p-6 bg-white">
          <p className="text-gray-800">?Apex standardized our cells and added traceability. We finally have clean production data.?</p>
          <footer className="mt-4 text-sm text-gray-600">Director of Quality, Electronics Assembly</footer>
        </blockquote>
      </div>
    </section>
  );
}
