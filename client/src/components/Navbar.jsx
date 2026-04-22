import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from '../store/authSlice';
import { useLogoutMutation } from '../store/apiSlice';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [logoutApiCall] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logoutUser());
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <nav className="bg-primary text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-heading font-bold tracking-wider">
              Kashmir<span className="text-secondary">Vista</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-secondary transition-colors">Home</Link>
            <Link to="/packages" className="hover:text-secondary transition-colors">Packages</Link>
            <Link to="/about" className="hover:text-secondary transition-colors">About</Link>
            <Link to="/contact" className="hover:text-secondary transition-colors">Contact</Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="hover:text-secondary transition-colors">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="bg-secondary px-4 py-2 rounded-md hover:bg-opacity-90 transition-all">
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="hover:text-secondary transition-colors">Login</Link>
                <Link to="/register" className="bg-secondary px-4 py-2 rounded-md hover:bg-opacity-90 transition-all">Register</Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-secondary focus:outline-none">
              {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-primary pb-4 px-4 space-y-2 border-t border-green-800">
          <Link to="/" className="block py-2 hover:text-secondary" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/packages" className="block py-2 hover:text-secondary" onClick={() => setIsOpen(false)}>Packages</Link>
          <Link to="/about" className="block py-2 hover:text-secondary" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/contact" className="block py-2 hover:text-secondary" onClick={() => setIsOpen(false)}>Contact</Link>
          {user ? (
            <>
              <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="block py-2 hover:text-secondary" onClick={() => setIsOpen(false)}>Dashboard</Link>
              <button onClick={() => { handleLogout(); setIsOpen(false); }} className="w-full text-left py-2 hover:text-secondary">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="block py-2 hover:text-secondary" onClick={() => setIsOpen(false)}>Login</Link>
              <Link to="/register" className="block py-2 text-secondary font-bold" onClick={() => setIsOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
