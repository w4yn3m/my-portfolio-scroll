
export default function Services() {
  return (
    <section id="services" className="py-20 px-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-12">Services</h2>
      <div className="grid md:grid-cols-3 gap-6 text-center">
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-2">Photography</h3>
          <p>Portraits, events, and creative shoots with professional editing.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-2">Videography</h3>
          <p>Cinematic storytelling with high-quality production.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-2">Video Editing</h3>
          <p>Seamless edits, color grading, and motion graphics.</p>
        </div>
      </div>
    </section>
  );
}
