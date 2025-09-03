
export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-8">Contact Me</h2>
      <form className="max-w-xl mx-auto space-y-4">
        <input type="text" placeholder="Your Name" className="w-full p-3 border rounded-xl" />
        <input type="email" placeholder="Your Email" className="w-full p-3 border rounded-xl" />
        <textarea placeholder="Your Message" rows="5" className="w-full p-3 border rounded-xl"></textarea>
        <button type="submit" className="w-full p-3 bg-black text-white rounded-xl hover:bg-gray-800 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}
