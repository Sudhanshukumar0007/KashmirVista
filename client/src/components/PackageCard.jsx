import { Link } from 'react-router-dom';
import { StarIcon, ClockIcon, MapPinIcon } from '@heroicons/react/24/solid';

export default function PackageCard({ pkg }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={pkg.images && pkg.images.length > 0 ? pkg.images.find(img => img.isCover)?.url || pkg.images[0].url : 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80'} 
          alt={pkg.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {pkg.discount > 0 && (
          <div className="absolute top-4 right-4 bg-secondary text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
            {pkg.discount}% OFF
          </div>
        )}
        <div className="absolute bottom-4 left-4 flex gap-2">
          <span className="bg-white/90 backdrop-blur-sm text-primary px-3 py-1 rounded-full text-sm font-medium shadow-sm">
            {pkg.type.charAt(0).toUpperCase() + pkg.type.slice(1)}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-heading font-bold text-gray-900 line-clamp-1 flex-1 pr-2">
            {pkg.title}
          </h3>
          <div className="flex items-center text-yellow-500 bg-yellow-50 px-2 py-1 rounded-md">
            <StarIcon className="h-4 w-4 mr-1" />
            <span className="font-bold text-sm">{pkg.rating > 0 ? pkg.rating.toFixed(1) : 'New'}</span>
          </div>
        </div>
        
        <div className="flex items-center text-gray-500 text-sm mb-4">
          <ClockIcon className="h-4 w-4 mr-1" />
          <span className="mr-4">{pkg.duration.days}D / {pkg.duration.nights}N</span>
          <MapPinIcon className="h-4 w-4 mr-1" />
          <span className="line-clamp-1">{pkg.destinations.join(', ')}</span>
        </div>
        
        <p className="text-gray-600 text-sm mb-6 line-clamp-2">
          {pkg.description}
        </p>
        
        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          <div>
            <p className="text-gray-500 text-xs">Starting from</p>
            <p className="text-2xl font-bold text-primary">₹{pkg.price.solo.toLocaleString()}</p>
          </div>
          <Link 
            to={`/packages/${pkg.slug}`}
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors font-medium shadow-sm"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
