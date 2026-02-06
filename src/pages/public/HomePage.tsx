import { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { useSettingsStore } from '@/stores';
import Navbar from '@/components/Navbar';
import '@/styles/pages/HomePage.css';

const HomePage = observer(() => {
  const settingsStore = useSettingsStore();
  const [isLoaded, setIsLoaded] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const splashTimer = setTimeout(() => {
      setShowSplash(false);
      setIsLoaded(true);
    }, 2000);
    return () => clearTimeout(splashTimer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setShowBackToTop(window.scrollY > 300);


    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {showSplash && (
        <div className="fixed inset-0 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center z-50">
          <div className="text-center">
            <div className="animate-scale-in-out mb-6">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto">
                <span className="text-5xl">⛵</span>
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-4 animate-slide-down">
              Isla Sakay
            </h1>
            <p className="text-blue-100 animate-pulse-slow">
              Loading your journey...
            </p>
          </div>
        </div>
      )}

      <Navbar />

      <section className="pt-24 pb-20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-blue-600/10"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            transition: 'transform 0.1s linear'
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className={`text-center ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <h2 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Welcome to Isla Sakay
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Your reliable transportation booking system for island hopping adventures.
              Book boat schedules, manage payments, and travel with confidence.
            </p>
            <div className="flex gap-4 justify-center">
              <a 
                href="#schedules" 
                className="inline-block px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                View Schedules
              </a>
              <a 
                href="#contact" 
                className="inline-block px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition font-semibold"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`max-w-3xl mx-auto text-center ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">About Isla Sakay</h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Isla Sakay is your trusted partner for island transportation in the region. We provide safe, 
              reliable, and convenient boat booking services connecting multiple island destinations.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our modern booking platform makes it easy to plan your trips, manage reservations, and 
              ensure a smooth travel experience across the islands.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className={`text-3xl font-bold text-center text-gray-900 mb-12 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
            Our Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className={`p-6 border border-gray-200 rounded-lg hover:shadow-lg transition transform hover:scale-105 duration-300 ${
              isLoaded ? 'animate-fade-in-up stagger-1' : 'opacity-0'
            }`}>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 animate-float-up">
                <span className="text-2xl">📅</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Easy Scheduling</h4>
              <p className="text-gray-600">
                View and book boat schedules with just a few clicks. Find the perfect departure time for your journey.
              </p>
            </div>

            <div className={`p-6 border border-gray-200 rounded-lg hover:shadow-lg transition transform hover:scale-105 duration-300 ${
              isLoaded ? 'animate-fade-in-up stagger-2' : 'opacity-0'
            }`}>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 animate-float-up" style={{ animationDelay: '0.2s' }}>
                <span className="text-2xl">💳</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Secure Payments</h4>
              <p className="text-gray-600">
                Process payments safely with our secure payment gateway. Multiple payment options available.
              </p>
            </div>

            <div className={`p-6 border border-gray-200 rounded-lg hover:shadow-lg transition transform hover:scale-105 duration-300 ${
              isLoaded ? 'animate-fade-in-up stagger-3' : 'opacity-0'
            }`}>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 animate-float-up" style={{ animationDelay: '0.4s' }}>
                <span className="text-2xl">👤</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">User Management</h4>
              <p className="text-gray-600">
                Manage your profile, bookings, and preferences all in one place with our user dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>



      <section className="bg-blue-50 py-20" id="schedules">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className={`text-3xl font-bold text-center text-gray-900 mb-12 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
            Boat Schedules
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {settingsStore.schedules.map((schedule, index) => (
              <div 
                key={schedule.id}
                className={`bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-600 ${
                  isLoaded ? `animate-fade-in-up stagger-${index + 1}` : 'opacity-0'
                }`}
              >
                <h4 className="text-xl font-semibold text-gray-900 mb-4">{schedule.route}</h4>
                <div className="space-y-3 text-gray-700">
                  <div className="flex items-center">
                    <span className="mr-3">🚤</span>
                    <div>
                      <p className="font-medium">Departure: {schedule.departure}</p>
                      <p className="text-sm text-gray-600">Arrival: {schedule.arrival}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{schedule.frequency}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className={`text-3xl font-bold text-center text-gray-900 mb-12 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
            Get in Touch
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className={`text-center p-6 ${
              isLoaded ? 'animate-fade-in-up stagger-1' : 'opacity-0'
            }`}>
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📞</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Call Us</h4>
              <p className="text-gray-600 mb-2">{settingsStore.contactInfo.phone}</p>
              <p className="text-gray-600">{settingsStore.contactInfo.officeHours}</p>
            </div>

            <div className={`text-center p-6 ${
              isLoaded ? 'animate-fade-in-up stagger-2' : 'opacity-0'
            }`}>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📧</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Email Us</h4>
              <p className="text-gray-600 mb-2">{settingsStore.contactInfo.email}</p>
              <p className="text-gray-600">Response within 24 hours</p>
            </div>

            <div className={`text-center p-6 ${
              isLoaded ? 'animate-fade-in-up stagger-3' : 'opacity-0'
            }`}>
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📍</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Visit Us</h4>
              <p className="text-gray-600 whitespace-pre-line">{settingsStore.contactInfo.officeAddress}</p>
            </div>
          </div>


        </div>
      </section>

      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h5 className="text-white font-semibold mb-4 text-lg">Isla Sakay</h5>
              <p className="text-sm">Your trusted island transportation solution.</p>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Quick Links</h5>
              <ul className="text-sm space-y-2">
                <li><a href="#about" className="hover:text-white transition">About</a></li>
                <li><a href="#features" className="hover:text-white transition">Features</a></li>
                <li><a href="#schedules" className="hover:text-white transition">Schedules</a></li>
                <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Services</h5>
              <ul className="text-sm space-y-2">
                <li className="text-gray-400">Passenger Booking</li>
                <li className="text-gray-400">Cargo Booking</li>
                <li className="text-gray-400">Route Management</li>
                <li className="text-gray-400">Schedule Information</li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Contact</h5>
              <ul className="text-sm space-y-2">
                <li><a href={`mailto:${settingsStore.contactInfo.email}`} className="hover:text-white transition">{settingsStore.contactInfo.email}</a></li>
                <li><a href={`tel:${settingsStore.contactInfo.phone.replace(/\s/g, '')}`} className="hover:text-white transition">{settingsStore.contactInfo.phone}</a></li>
                <li className="mt-3 text-gray-400">{settingsStore.contactInfo.officeHours}</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 Isla Sakay. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg transform transition-all duration-300 hover:scale-110 animate-float-up z-40"
          aria-label="Back to top"
        >
          ↑
        </button>
      )}
    </div>
  );
});

export default HomePage;
