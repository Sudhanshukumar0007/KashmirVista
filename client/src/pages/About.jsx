import { Link } from 'react-router-dom';

const team = [
  {
    name: 'Amir Khan',
    role: 'Founder & CEO',
    bio: 'Born and raised in Srinagar, Amir has spent 20 years curating life-changing Himalayan journeys.',
    initials: 'AK',
    color: 'bg-[#1A4A2E]',
  },
  {
    name: 'Priya Sharma',
    role: 'Head of Operations',
    bio: 'Priya ensures every tour runs like clockwork — from houseboats to high-altitude treks.',
    initials: 'PS',
    color: 'bg-[#E8651A]',
  },
  {
    name: 'Tariq Lone',
    role: 'Lead Travel Consultant',
    bio: 'Tariq has trekked every major trail in Kashmir and turns your dream itinerary into reality.',
    initials: 'TL',
    color: 'bg-teal-700',
  },
];

const stats = [
  { value: '10,000+', label: 'Happy Travellers' },
  { value: '150+', label: 'Curated Packages' },
  { value: '15+', label: 'Years of Experience' },
  { value: '4.9★', label: 'Average Rating' },
];

const values = [
  {
    title: 'Authentic Experiences',
    desc: 'We go beyond tourist hotspots to connect you with the real heart of Kashmir — its people, cuisine, and traditions.',
  },
  {
    title: 'Responsible Tourism',
    desc: 'We partner with local guides and eco-friendly lodges to preserve the breathtaking landscape for future generations.',
  },
  {
    title: 'Tailored Journeys',
    desc: 'No cookie-cutter tours. Every itinerary is crafted around your travel style, budget, and bucket-list moments.',
  },
  {
    title: 'End-to-End Support',
    desc: 'From the moment you book to the day you return home, our team is reachable 24 / 7.',
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#F8F7F4]">
      {/* Hero */}
      <div className="relative bg-[#1A4A2E] text-white py-24 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=1400')] bg-cover bg-center" />
        <div className="relative">
          <p className="text-[#E8651A] font-semibold tracking-widest uppercase text-sm mb-3">Our Story</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Crafting Unforgettable<br />Kashmir Memories
          </h1>
          <p className="text-green-200 text-lg max-w-2xl mx-auto">
            KashmirVista was born out of a simple belief — that the world's most beautiful valley
            deserves the world's most thoughtful travel experiences.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white py-12">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl md:text-4xl font-bold text-[#1A4A2E]">{value}</p>
              <p className="text-gray-500 mt-1 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mission */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#E8651A] font-semibold uppercase tracking-widest text-sm mb-2">Who We Are</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
              More Than a Travel Agency
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Founded in 2009, KashmirVista has become the region's most trusted travel partner.
              We are a team of passionate Kashmiris who know every shikara lane in Dal Lake,
              every meadow in Gulmarg, and every saffron field in Pampore.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our mission is simple: put you in the right place at the right moment, surrounded
              by the right people, so you leave Kashmir changed forever.
            </p>
            <Link
              to="/packages"
              className="inline-block bg-[#1A4A2E] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#153d25] transition-colors"
            >
              Explore Packages
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1598204100735-a3b4af6fbfa3?w=400"
              alt="Srinagar Dal Lake"
              className="rounded-2xl w-full h-48 object-cover mt-6"
            />
            <img
              src="https://images.unsplash.com/photo-1612456225673-7b8e6f3d4781?w=400"
              alt="Gulmarg Snow"
              className="rounded-2xl w-full h-48 object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"
              alt="Kashmir Valley"
              className="rounded-2xl w-full h-48 object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400"
              alt="Mountain Trek"
              className="rounded-2xl w-full h-48 object-cover mt-6"
            />
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-[#E8651A] font-semibold uppercase tracking-widest text-sm mb-2">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map(({ title, desc }) => (
              <div key={title} className="flex gap-4">
                <div className="w-2 rounded-full bg-[#1A4A2E] shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-800 text-lg mb-1">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <p className="text-[#E8651A] font-semibold uppercase tracking-widest text-sm mb-2">The People Behind the Magic</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800" style={{ fontFamily: "'Playfair Display', serif" }}>
            Meet Our Team
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {team.map(({ name, role, bio, initials, color }) => (
            <div key={name} className="bg-white rounded-2xl shadow-sm p-8 text-center">
              <div className={`${color} text-white w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}>
                {initials}
              </div>
              <h3 className="font-bold text-gray-800 text-lg">{name}</h3>
              <p className="text-[#E8651A] text-sm font-medium mb-3">{role}</p>
              <p className="text-gray-500 text-sm leading-relaxed">{bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#1A4A2E] text-white text-center py-16 px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Ready to Begin Your Journey?
        </h2>
        <p className="text-green-200 mb-8 max-w-xl mx-auto">
          Let us plan the Kashmir trip of your dreams. Our experts are just a message away.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link to="/packages" className="bg-[#E8651A] text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
            View Packages
          </Link>
          <Link to="/contact" className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#1A4A2E] transition-colors">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
