
export default function Portfolio() {
  const items = [
    { type: 'photo', src: '/src/assets/sample1.jpg', title: 'Photography Project' },
    { type: 'video', src: '/src/assets/sample-video.mp4', title: 'Videography Project' },
    { type: 'edit', src: '/src/assets/sample2.jpg', title: 'Video Editing Project' },
    { type: 'photo', src: '/src/assets/sample3.jpg', title: 'Photography Project 2' },
  ];

  return (
    <section id="portfolio" className="py-20 px-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-12">My Portfolio</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <div key={i} className="bg-white shadow-lg rounded-2xl overflow-hidden">
            {it.type === 'video' ? (
              <video controls className="w-full h-64 object-cover">
                <source src={it.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <img src={it.src} alt={it.title} className="w-full h-64 object-cover" />
            )}
            <div className="p-4">{it.title}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
