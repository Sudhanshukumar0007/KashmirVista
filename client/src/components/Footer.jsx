import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-heading font-bold mb-4">Kashmir<span className="text-secondary">Vista</span></h3>
            <p className="text-gray-400">Experience the Paradise on Earth with our curated luxury travel packages. Discover the untold beauty of Kashmir.</p>
          </div>
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/" className="hover:text-secondary transition-colors">Home</Link></li>
              <li><Link to="/packages" className="hover:text-secondary transition-colors">All Packages</Link></li>
              <li><Link to="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Destinations</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/packages?keyword=Srinagar" className="hover:text-secondary transition-colors">Srinagar</Link></li>
              <li><Link to="/packages?keyword=Gulmarg" className="hover:text-secondary transition-colors">Gulmarg</Link></li>
              <li><Link to="/packages?keyword=Pahalgam" className="hover:text-secondary transition-colors">Pahalgam</Link></li>
              <li><Link to="/packages?keyword=Sonamarg" className="hover:text-secondary transition-colors">Sonamarg</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-400 mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <form className="flex">
              <input type="email" placeholder="Enter your email" className="px-4 py-2 w-full text-gray-900 focus:outline-none rounded-l-md" />
              <button type="submit" className="bg-secondary px-4 py-2 rounded-r-md hover:bg-opacity-90 transition-colors">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} KashmirVista. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
