export default function Home() {
  return (
    <div className="bg-light min-h-screen">
      <div className="relative h-screen bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1595815771614-ade9d652a65d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Dal Lake" 
          className="w-full h-full object-cover object-center absolute inset-0 z-0"
        />
        <div className="relative z-20 h-full flex flex-col justify-center items-center text-white text-center px-4">
          <h1 className="text-5xl md:text-7xl font-heading mb-6 drop-shadow-lg">Discover Kashmir</h1>
          <p className="text-xl md:text-2xl font-body max-w-2xl mb-10 drop-shadow-md">Experience the Paradise on Earth with our curated luxury travel packages.</p>
          <a href="/packages" className="bg-secondary text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-opacity-90 transition-all shadow-lg">Explore Packages</a>
        </div>
      </div>
    </div>
  );
}
