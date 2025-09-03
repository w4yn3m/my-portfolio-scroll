
export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black text-white flex justify-between items-center px-6 py-4 shadow-lg z-50">
      <h1 className="text-xl font-bold">Shourya</h1>
      <div className="space-x-6">
        <a href="#home" className="hover:text-gray-300">Home</a>
        <a href="#about" className="hover:text-gray-300">About</a>
        <a href="#portfolio" className="hover:text-gray-300">Portfolio</a>
        <a href="#services" className="hover:text-gray-300">Services</a>
        <a href="#contact" className="hover:text-gray-300">Contact</a>
      </div>
    </nav>
  );
}
