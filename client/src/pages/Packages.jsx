import { useState } from 'react';
import { useGetPackagesQuery } from '../store/apiSlice';
import PackageCard from '../components/PackageCard';

export default function Packages() {
  const [filters, setFilters] = useState({ page: 1, limit: 9 });
  const { data, isLoading, error } = useGetPackagesQuery(filters);

  return (
    <div className="bg-light min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">Discover Our Packages</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">From thrilling adventures to romantic honeymoons, find the perfect Kashmir experience tailored just for you.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="w-full lg:w-1/4">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-heading font-bold mb-4">Filters</h3>
              {/* Type Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-2">Package Type</h4>
                <select 
                  className="w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
                  onChange={(e) => setFilters({ ...filters, type: e.target.value, page: 1 })}
                  defaultValue=""
                >
                  <option value="">All Types</option>
                  <option value="solo">Solo Traveller</option>
                  <option value="couple">Couple / Honeymoon</option>
                  <option value="family">Family Package</option>
                  <option value="group">Group Tour</option>
                </select>
              </div>

              {/* Sort By */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-2">Sort By</h4>
                <select 
                  className="w-full p-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
                  onChange={(e) => setFilters({ ...filters, sort: e.target.value, page: 1 })}
                  defaultValue=""
                >
                  <option value="">Recommended</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Package Grid */}
          <div className="w-full lg:w-3/4">
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>
            ) : error ? (
              <div className="bg-red-50 text-red-600 p-4 rounded-lg">
                Error loading packages. Please try again later.
              </div>
            ) : data?.packages?.length === 0 ? (
              <div className="bg-white p-8 text-center rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-medium text-gray-900 mb-2">No packages found</h3>
                <p className="text-gray-500">Try adjusting your filters to find what you're looking for.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {data?.packages?.map((pkg) => (
                    <PackageCard key={pkg._id} pkg={pkg} />
                  ))}
                </div>
                
                {/* Pagination */}
                {data?.pages > 1 && (
                  <div className="flex justify-center mt-12 space-x-2">
                    {[...Array(data.pages).keys()].map((x) => (
                      <button
                        key={x + 1}
                        onClick={() => setFilters({ ...filters, page: x + 1 })}
                        className={`px-4 py-2 rounded-md ${
                          filters.page === x + 1
                            ? 'bg-primary text-white'
                            : 'bg-white text-gray-700 hover:bg-gray-100'
                        } border border-gray-200 transition-colors`}
                      >
                        {x + 1}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
