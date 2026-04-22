import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useGetMyBookingsQuery } from '../store/apiSlice';
import { DocumentArrowDownIcon } from '@heroicons/react/24/outline';

export default function Dashboard() {
  const { user } = useSelector(state => state.auth);
  const { data: bookings, isLoading } = useGetMyBookingsQuery();
  const [activeTab, setActiveTab] = useState('bookings');

  if (!user) return <div className="p-8 text-center">Please login</div>;

  return (
    <div className="bg-light min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="w-full md:w-1/4">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex flex-col items-center mb-6 pb-6 border-b border-gray-100">
                <div className="h-20 w-20 bg-primary text-white rounded-full flex items-center justify-center text-3xl font-bold mb-4">
                  {user.name.charAt(0)}
                </div>
                <h3 className="text-xl font-heading font-bold">{user.name}</h3>
                <p className="text-gray-500">{user.email}</p>
              </div>
              
              <nav className="space-y-2">
                {['profile', 'bookings', 'wishlist', 'reviews'].map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${activeTab === tab ? 'bg-primary text-white' : 'hover:bg-gray-50 text-gray-700'}`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </nav>
            </div>
          </div>
          
          {/* Main Area */}
          <div className="w-full md:w-3/4">
            <div className="bg-white rounded-xl shadow-md p-8 min-h-[500px]">
              
              {activeTab === 'profile' && (
                <div>
                  <h3 className="text-2xl font-heading font-bold mb-6">My Profile</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Full Name</label>
                      <p className="font-medium text-gray-900 border-b border-gray-100 pb-2">{user.name}</p>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Email</label>
                      <p className="font-medium text-gray-900 border-b border-gray-100 pb-2">{user.email}</p>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Phone</label>
                      <p className="font-medium text-gray-900 border-b border-gray-100 pb-2">{user.phone || 'Not provided'}</p>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'bookings' && (
                <div>
                  <h3 className="text-2xl font-heading font-bold mb-6">My Bookings</h3>
                  {isLoading ? (
                    <div className="flex justify-center p-8"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>
                  ) : bookings?.length > 0 ? (
                    <div className="space-y-4">
                      {bookings.map(booking => (
                        <div key={booking._id} className="border border-gray-200 rounded-lg p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                          <div className="flex-1">
                            <h4 className="font-bold text-lg mb-1">{booking.package?.title || 'Unknown Package'}</h4>
                            <p className="text-gray-500 text-sm mb-2">
                              Travel Date: {new Date(booking.travelDate).toLocaleDateString()}
                            </p>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                              booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 
                              booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                              'bg-red-100 text-red-700'
                            }`}>
                              {booking.status}
                            </span>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-xl text-primary mb-2">₹{booking.totalPrice.toLocaleString()}</p>
                            <button className="flex items-center text-sm text-secondary hover:underline">
                              <DocumentArrowDownIcon className="h-4 w-4 mr-1" />
                              Download PDF
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-8">You haven't made any bookings yet.</p>
                  )}
                </div>
              )}

              {(activeTab === 'wishlist' || activeTab === 'reviews') && (
                <div className="flex items-center justify-center h-64 text-gray-500">
                  <p>This section is under development.</p>
                </div>
              )}
              
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
