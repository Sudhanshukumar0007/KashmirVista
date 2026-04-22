import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useGetPackageBySlugQuery } from '../store/apiSlice';
import { StarIcon, ClockIcon, MapPinIcon, CurrencyRupeeIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/solid';

export default function PackageDetail() {
  const { slug } = useParams();
  const { data: pkg, isLoading, error } = useGetPackageBySlugQuery(slug);
  const [activeTab, setActiveTab] = useState('overview');

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !pkg) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">Package Not Found</h2>
          <p className="text-gray-500 mb-8">The package you are looking for does not exist or has been removed.</p>
          <Link to="/packages" className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-colors">
            Back to Packages
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-light min-h-screen pb-16">
      {/* Hero Image */}
      <div className="relative h-[60vh] w-full">
        <img 
          src={pkg.images?.find(i => i.isCover)?.url || pkg.images?.[0]?.url || 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1600&q=80'} 
          alt={pkg.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 text-white bg-gradient-to-t from-black/80 to-transparent">
          <div className="max-w-7xl mx-auto">
            <span className="bg-secondary text-white px-4 py-1 rounded-full text-sm font-bold tracking-wider mb-4 inline-block uppercase">
              {pkg.type}
            </span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4 drop-shadow-md">{pkg.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-lg">
              <div className="flex items-center">
                <ClockIcon className="h-6 w-6 mr-2 text-secondary" />
                <span>{pkg.duration.days} Days / {pkg.duration.nights} Nights</span>
              </div>
              <div className="flex items-center">
                <MapPinIcon className="h-6 w-6 mr-2 text-secondary" />
                <span>{pkg.destinations.join(' → ')}</span>
              </div>
              <div className="flex items-center text-yellow-400">
                <StarIcon className="h-6 w-6 mr-2" />
                <span className="font-bold text-white">{pkg.rating > 0 ? pkg.rating.toFixed(1) : 'No reviews yet'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="w-full lg:w-2/3">
            {/* Tabs */}
            <div className="flex overflow-x-auto border-b border-gray-200 mb-8 pb-1 scrollbar-hide">
              {['overview', 'itinerary', 'inclusions', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 font-medium text-lg whitespace-nowrap border-b-2 transition-colors ${
                    activeTab === tab 
                      ? 'border-primary text-primary' 
                      : 'border-transparent text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              {activeTab === 'overview' && (
                <div className="prose prose-lg max-w-none text-gray-600">
                  <p>{pkg.description}</p>
                </div>
              )}

              {activeTab === 'itinerary' && (
                <div className="space-y-8">
                  {pkg.itinerary?.length > 0 ? pkg.itinerary.map((day, idx) => (
                    <div key={idx} className="relative pl-8 md:pl-0">
                      <div className="hidden md:block absolute left-[120px] top-0 bottom-0 w-px bg-gray-200"></div>
                      <div className="hidden md:flex absolute left-[113px] top-2 h-4 w-4 rounded-full bg-secondary border-4 border-white"></div>
                      
                      <div className="md:flex gap-8">
                        <div className="md:w-[100px] flex-shrink-0">
                          <span className="text-secondary font-bold text-lg">Day {day.day}</span>
                        </div>
                        <div className="flex-1 pb-8">
                          <h4 className="text-xl font-heading font-bold text-gray-900 mb-2">{day.title}</h4>
                          <p className="text-gray-600 mb-4">{day.description}</p>
                          <ul className="space-y-2">
                            {day.activities?.map((activity, i) => (
                              <li key={i} className="flex items-start text-sm text-gray-500">
                                <span className="mr-2 text-primary">•</span>
                                {activity}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <p className="text-gray-500">Itinerary details will be provided soon.</p>
                  )}
                </div>
              )}

              {activeTab === 'inclusions' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-heading font-bold text-gray-900 mb-6 flex items-center">
                      <CheckCircleIcon className="h-6 w-6 text-green-500 mr-2" /> What's Included
                    </h4>
                    <ul className="space-y-3">
                      {pkg.inclusions?.map((item, i) => (
                        <li key={i} className="flex items-start text-gray-600">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-heading font-bold text-gray-900 mb-6 flex items-center">
                      <XCircleIcon className="h-6 w-6 text-red-500 mr-2" /> What's Excluded
                    </h4>
                    <ul className="space-y-3">
                      {pkg.exclusions?.map((item, i) => (
                        <li key={i} className="flex items-start text-gray-600">
                          <XCircleIcon className="h-5 w-5 text-red-400 mr-3 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <h4 className="text-xl font-heading font-bold text-gray-900 mb-6">Guest Reviews</h4>
                  {pkg.reviews?.length > 0 ? (
                    <div className="space-y-6">
                      {pkg.reviews.map((review, i) => (
                        <div key={i} className="border-b border-gray-100 pb-6 last:border-0">
                          <div className="flex items-center justify-between mb-2">
                            <div className="font-medium text-gray-900">{review.user?.name || 'Guest'}</div>
                            <div className="flex text-yellow-400">
                              {[...Array(5)].map((_, idx) => (
                                <StarIcon key={idx} className={`h-4 w-4 ${idx < review.rating ? 'text-yellow-400' : 'text-gray-200'}`} />
                              ))}
                            </div>
                          </div>
                          <h5 className="font-medium text-gray-800 text-sm mb-1">{review.title}</h5>
                          <p className="text-gray-600 text-sm">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No reviews yet. Book this package and be the first to review!</p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 sticky top-24">
              <div className="mb-6">
                <p className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-2">Starting from</p>
                <div className="flex items-end gap-2">
                  <h3 className="text-4xl font-bold text-primary">₹{pkg.price?.solo?.toLocaleString() || 'N/A'}</h3>
                  <span className="text-gray-500 mb-1">/ person</span>
                </div>
                {pkg.discount > 0 && (
                  <p className="text-green-600 text-sm font-medium mt-2">Includes {pkg.discount}% early bird discount</p>
                )}
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center py-3 border-b border-gray-100 text-gray-600">
                  <span>Solo Traveller</span>
                  <span className="font-medium text-gray-900">₹{pkg.price?.solo?.toLocaleString() || '-'}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100 text-gray-600">
                  <span>Couple (per person)</span>
                  <span className="font-medium text-gray-900">₹{pkg.price?.couple?.toLocaleString() || '-'}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100 text-gray-600">
                  <span>Group (per person)</span>
                  <span className="font-medium text-gray-900">₹{pkg.price?.group?.toLocaleString() || '-'}</span>
                </div>
              </div>

              <Link 
                to={`/book/${pkg._id}`}
                className="block w-full text-center bg-secondary text-white py-4 rounded-lg font-bold text-lg hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg"
              >
                Proceed to Booking
              </Link>
              
              <p className="text-center text-sm text-gray-500 mt-4">No hidden charges. Secure payment.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
