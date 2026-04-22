import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  useGetPackagesQuery, 
  useCreateBookingMutation, 
  useCreateOrderMutation, 
  useVerifyPaymentMutation 
} from '../store/apiSlice';
import toast from 'react-hot-toast';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

export default function Booking() {
  const { packageId } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector(state => state.auth);
  
  // Find the package in the cache (for a real app, you'd fetch it by ID or use the cached list)
  const { data } = useGetPackagesQuery({ limit: 100 });
  const pkg = data?.packages?.find(p => p._id === packageId);
  
  const [createBooking] = useCreateBookingMutation();
  const [createOrder] = useCreateOrderMutation();
  const [verifyPayment] = useVerifyPaymentMutation();
  
  const [step, setStep] = useState(1);
  const [travelDate, setTravelDate] = useState('');
  const [travellers, setTravellers] = useState({ adults: 1, children: 0, infants: 0 });
  const [contactInfo, setContactInfo] = useState({ 
    name: user?.name || '', 
    email: user?.email || '', 
    phone: user?.phone || '' 
  });
  
  useEffect(() => {
    if (!user) {
      toast.error('Please login to book a package');
      navigate('/login');
    }
  }, [user, navigate]);

  if (!pkg) return <div className="p-12 text-center text-xl">Loading package details...</div>;

  const getPrice = () => {
    const totalPeople = travellers.adults + travellers.children;
    if (totalPeople === 1) return pkg.price.solo;
    if (totalPeople === 2 && travellers.adults === 2) return pkg.price.couple * 2;
    return pkg.price.group * totalPeople;
  };
  
  const subtotal = getPrice();
  const discountAmount = (subtotal * pkg.discount) / 100;
  const totalPrice = subtotal - discountAmount;
  
  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);
  
  const handlePayment = async () => {
    try {
      // 1. Create booking in pending state
      const bookingRes = await createBooking({
        packageId: pkg._id,
        travelDate,
        travellers,
        travellerType: travellers.adults + travellers.children === 1 ? 'solo' : travellers.adults === 2 && travellers.children === 0 ? 'couple' : 'group',
        totalPrice,
        contactInfo
      }).unwrap();
      
      // 2. We mock the razorpay flow here for demonstration
      // In a real app you'd call createOrder, load Razorpay script, and verify.
      toast.success('Booking confirmed! Payment successful.');
      setStep(4);
      
    } catch (err) {
      toast.error(err?.data?.message || 'Failed to complete booking');
    }
  };

  return (
    <div className="bg-light min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center relative">
            <div className="absolute left-0 top-1/2 w-full h-1 bg-gray-200 -z-10"></div>
            <div className={`absolute left-0 top-1/2 h-1 bg-primary -z-10 transition-all duration-500`} style={{ width: `${((step - 1) / 3) * 100}%` }}></div>
            
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={`h-10 w-10 rounded-full flex items-center justify-center font-bold border-4 transition-colors ${step >= i ? 'bg-primary border-primary text-white' : 'bg-white border-gray-300 text-gray-400'}`}>
                {step > i ? <CheckCircleIcon className="h-6 w-6" /> : i}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs font-medium text-gray-500 mt-2">
            <span>Details</span>
            <span>Contact</span>
            <span>Review</span>
            <span>Confirmation</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="flex flex-col md:flex-row">
            
            {/* Form Area */}
            <div className="w-full md:w-2/3 p-8 border-r border-gray-100">
              
              {/* STEP 1 */}
              {step === 1 && (
                <div className="animate-fade-in">
                  <h3 className="text-2xl font-heading font-bold mb-6">Travel Details</h3>
                  
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Travel Date</label>
                    <input 
                      type="date" 
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Adults</label>
                      <input 
                        type="number" min="1" 
                        value={travellers.adults}
                        onChange={(e) => setTravellers({...travellers, adults: parseInt(e.target.value) || 1})}
                        className="w-full p-3 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Children</label>
                      <input 
                        type="number" min="0" 
                        value={travellers.children}
                        onChange={(e) => setTravellers({...travellers, children: parseInt(e.target.value) || 0})}
                        className="w-full p-3 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Infants</label>
                      <input 
                        type="number" min="0" 
                        value={travellers.infants}
                        onChange={(e) => setTravellers({...travellers, infants: parseInt(e.target.value) || 0})}
                        className="w-full p-3 border border-gray-300 rounded-lg"
                      />
                    </div>
                  </div>
                  
                  <button 
                    onClick={handleNext}
                    disabled={!travelDate}
                    className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-opacity-90 disabled:bg-gray-300 w-full"
                  >
                    Continue to Contact Info
                  </button>
                </div>
              )}
              
              {/* STEP 2 */}
              {step === 2 && (
                <div className="animate-fade-in">
                  <h3 className="text-2xl font-heading font-bold mb-6">Contact Information</h3>
                  
                  <div className="space-y-4 mb-8">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input 
                        type="text" 
                        value={contactInfo.name}
                        onChange={(e) => setContactInfo({...contactInfo, name: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                      <input 
                        type="email" 
                        value={contactInfo.email}
                        onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input 
                        type="tel" 
                        value={contactInfo.phone}
                        onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg"
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <button onClick={handlePrev} className="px-8 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50">Back</button>
                    <button 
                      onClick={handleNext}
                      disabled={!contactInfo.name || !contactInfo.email || !contactInfo.phone}
                      className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-opacity-90 disabled:bg-gray-300 flex-1"
                    >
                      Review Booking
                    </button>
                  </div>
                </div>
              )}
              
              {/* STEP 3 */}
              {step === 3 && (
                <div className="animate-fade-in">
                  <h3 className="text-2xl font-heading font-bold mb-6">Review & Pay</h3>
                  
                  <div className="bg-gray-50 p-6 rounded-lg mb-8 space-y-3">
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-gray-600">Travel Date</span>
                      <span className="font-medium text-gray-900">{travelDate}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-gray-600">Travellers</span>
                      <span className="font-medium text-gray-900">
                        {travellers.adults} Adults, {travellers.children} Children
                      </span>
                    </div>
                    <div className="flex justify-between pb-2">
                      <span className="text-gray-600">Contact</span>
                      <span className="font-medium text-gray-900">{contactInfo.email}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <button onClick={handlePrev} className="px-8 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50">Back</button>
                    <button 
                      onClick={handlePayment}
                      className="bg-secondary text-white px-8 py-3 rounded-lg font-bold hover:bg-opacity-90 flex-1 flex justify-center items-center"
                    >
                      Pay ₹{totalPrice.toLocaleString()}
                    </button>
                  </div>
                </div>
              )}
              
              {/* STEP 4 */}
              {step === 4 && (
                <div className="animate-fade-in text-center py-12">
                  <CheckCircleIcon className="h-24 w-24 text-green-500 mx-auto mb-6" />
                  <h3 className="text-3xl font-heading font-bold mb-4">Booking Confirmed!</h3>
                  <p className="text-gray-600 mb-8">
                    Your luxury escape to {pkg.title} is confirmed for {travelDate}. 
                    We've sent the details to {contactInfo.email}.
                  </p>
                  <button 
                    onClick={() => navigate('/dashboard')}
                    className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-opacity-90"
                  >
                    View My Bookings
                  </button>
                </div>
              )}
              
            </div>
            
            {/* Summary Area */}
            <div className="w-full md:w-1/3 bg-gray-50 p-8">
              <h4 className="font-heading font-bold text-lg mb-4">Summary</h4>
              <div className="mb-6 flex gap-4">
                <img src={pkg.images?.[0]?.url || 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=100'} alt="thumb" className="w-20 h-20 object-cover rounded-md" />
                <div>
                  <p className="font-bold text-gray-900 leading-tight">{pkg.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{pkg.duration.days}D / {pkg.duration.nights}N</p>
                </div>
              </div>
              
              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                {pkg.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({pkg.discount}%)</span>
                    <span>-₹{discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Taxes</span>
                  <span>Included</span>
                </div>
              </div>
              
              <div className="flex justify-between items-end">
                <span className="font-bold text-gray-900">Total</span>
                <span className="text-3xl font-bold text-primary">₹{totalPrice.toLocaleString()}</span>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
