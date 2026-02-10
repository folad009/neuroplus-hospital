import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ChatWidget } from './components/ChatWidget';
import { BookingModal } from './components/BookingModal';
import { Testimonials } from './components/Testimonials';
import { PageView } from './types';
import { 
  HeartPulse, 
  Brain, 
  Pill, 
  Users, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Stethoscope,
  Activity,
  CalendarCheck
} from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>(PageView.HOME);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const openBooking = () => setIsBookingModalOpen(true);

  const renderHome = () => (
    <>
      <Hero onNavigate={setCurrentPage} onBookNow={openBooking} />
      
      {/* Introduction */}
      <section className="py-20 bg-white" aria-labelledby="intro-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 id="intro-heading" className="text-3xl font-bold text-slate-900 mb-4">Dedicated to Your Mental Wellness</h2>
            <p className="text-lg text-slate-700 leading-relaxed">
              At NeuroPlus, we believe that mental health is as important as physical health. 
              Our team of dedicated professionals uses evidence-based treatments to help you find balance and peace.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-xl border border-slate-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <Brain className="text-teal-800" size={24} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Expert Diagnosis</h3>
              <p className="text-slate-700">Comprehensive psychiatric evaluations by experienced consultants to understand your unique needs.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-xl border border-slate-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <HeartPulse className="text-blue-800" size={24} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Personalized Care</h3>
              <p className="text-slate-700">Individualized treatment plans combining medication management, therapy, and holistic support.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-xl border border-slate-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <ShieldCheck className="text-purple-800" size={24} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Safe Environment</h3>
              <p className="text-slate-700">A compassionate, non-judgmental space offering both inpatient and outpatient recovery programs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Specializations Highlight */}
      <section className="py-20 bg-slate-50" aria-labelledby="specs-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <img 
                src="https://picsum.photos/800/600?grayscale" 
                alt="Doctor talking to patient" 
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="md:w-1/2">
              <h2 id="specs-heading" className="text-3xl font-bold text-slate-900 mb-6">Areas of Specialization</h2>
              <p className="text-slate-700 mb-8">We offer specialized care for a wide range of mental health conditions, ensuring expert attention where it matters most.</p>
              
              <ul className="space-y-4">
                {[
                  'Major Depressive Disorder',
                  'Bipolar Disorder', 
                  'Schizophrenia & Psychosis',
                  'Addiction & Substance Abuse'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center text-slate-800 bg-white p-4 rounded-lg shadow-sm border border-slate-200">
                    <div className="mr-4 text-teal-700"><Stethoscope size={20} aria-hidden="true" /></div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={() => setCurrentPage(PageView.SERVICES)}
                className="mt-8 text-teal-800 font-semibold hover:text-teal-900 flex items-center hover:underline focus:outline-none focus:ring-2 focus:ring-teal-700 rounded p-1"
              >
                View all services &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />
    </>
  );

  const renderAbout = () => (
    <div className="animate-fade-in">
      <div className="bg-teal-900 py-20 text-center text-white">
        <h1 className="text-4xl font-bold mb-4">About NeuroPlus</h1>
        <p className="text-teal-100 max-w-2xl mx-auto px-4">Compassionate care provided by a team of dedicated professionals.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Who We Are</h2>
            <p className="text-slate-700 mb-6 leading-relaxed">
              We are a team of professionals committed to helping people with mental health or emotional problems and addictions. 
              NeuroPlus was founded on the belief that everyone deserves access to high-quality mental healthcare in a dignified setting.
            </p>
            <p className="text-slate-700 mb-6 leading-relaxed">
              Our multidisciplinary approach ensures that we treat the whole person, not just the symptoms. We understand that the journey to recovery is unique for everyone.
            </p>
            
            <div className="bg-teal-50 border-l-4 border-teal-700 p-6 my-8 rounded-r-lg">
              <h3 className="text-teal-900 font-bold mb-2">Our Mission</h3>
              <p className="text-teal-800 italic">
                “To improve the well-being of the patients we serve by providing expert quality care, a comprehensive array of services, convenient and timely access, delivered with exceptional service and compassion.”
              </p>
            </div>
          </div>

          <div>
             <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Multidisciplinary Team</h2>
             <p className="text-slate-700 mb-8">Our team treats each patient as an individual. We collaborate closely to ensure the best outcomes.</p>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Addiction Psychiatrist',
                  'Consultant Psychiatrists',
                  'Clinical Psychologist',
                  'Psychotherapist',
                  'Occupational Therapist',
                  'Counselors',
                  'Social Workers',
                  'Psychiatric Nurses',
                  'Patient Care Technicians'
                ].map((role, idx) => (
                  <div key={idx} className="flex items-center p-3 bg-white rounded-lg shadow-sm border border-slate-200">
                    <Users size={16} className="text-teal-700 mr-3" aria-hidden="true" />
                    <span className="text-sm font-medium text-slate-800">{role}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderServices = () => (
    <div className="animate-fade-in">
       <div className="bg-blue-900 py-20 text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Our Services</h1>
        <p className="text-blue-100 max-w-2xl mx-auto px-4">Evidence-based treatments tailored to your recovery journey.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 overflow-hidden bg-slate-200">
              <img src="https://picsum.photos/600/400?random=1" alt="Depression treatment" className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Depression Treatment</h3>
              <p className="text-slate-700 mb-4 text-sm">Comprehensive care for major depressive disorders using therapy and medication management to restore emotional balance.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 overflow-hidden bg-slate-200">
              <img src="https://picsum.photos/600/400?random=2" alt="Bipolar treatment" className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Bipolar Disorder</h3>
              <p className="text-slate-700 mb-4 text-sm">Mood stabilization strategies and ongoing support to manage the highs and lows of bipolar disorder effectively.</p>
            </div>
          </div>

           {/* Card 3 */}
           <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 overflow-hidden bg-slate-200">
              <img src="https://picsum.photos/600/400?random=3" alt="Schizophrenia treatment" className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Schizophrenia Care</h3>
              <p className="text-slate-700 mb-4 text-sm">Specialized antipsychotic treatments and psychosocial interventions to help manage symptoms and improve daily functioning.</p>
            </div>
          </div>

           {/* Card 4 */}
           <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 overflow-hidden bg-slate-200">
              <img src="https://picsum.photos/600/400?random=4" alt="Addiction recovery" className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Addiction Recovery</h3>
              <p className="text-slate-700 mb-4 text-sm">Detoxification and rehabilitation programs for substance abuse, focusing on relapse prevention and long-term sobriety.</p>
            </div>
          </div>

          {/* Card 5 */}
           <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 bg-teal-50 flex items-center justify-center">
              <Pill className="text-teal-700 w-16 h-16" aria-hidden="true" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Outpatient Programs</h3>
              <p className="text-slate-700 mb-4 text-sm">Flexible treatment schedules that allow patients to maintain their daily responsibilities while receiving expert care.</p>
            </div>
          </div>

           {/* Card 6 */}
           <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 bg-blue-50 flex items-center justify-center">
               <Users className="text-blue-700 w-16 h-16" aria-hidden="true" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Inpatient Admission</h3>
              <p className="text-slate-700 mb-4 text-sm">24/7 care in a safe facility for patients requiring intensive monitoring and stabilization.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="animate-fade-in">
       <div className="bg-slate-900 py-20 text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-slate-300 max-w-2xl mx-auto px-4">We are here to help. Reach out to schedule an appointment or ask questions.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12">
          
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-900">Send us a Message</h2>
                <button 
                  onClick={openBooking}
                  className="hidden md:flex items-center gap-2 px-4 py-2 bg-teal-100 text-teal-700 font-semibold rounded-lg hover:bg-teal-200 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                    <CalendarCheck size={18} /> Book Now
                </button>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input id="fullName" type="text" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all text-slate-900" placeholder="John Doe" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input id="email" type="email" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all text-slate-900" placeholder="john@example.com" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                  <input id="phone" type="tel" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all text-slate-900" placeholder="(123) 456-7890" />
                </div>
              </div>
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-1">Service Needed</label>
                <select id="service" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all bg-white text-slate-900">
                  <option>General Inquiry</option>
                  <option>Book Appointment</option>
                  <option>Addiction Support</option>
                  <option>Depression/Anxiety</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                <textarea id="message" rows={4} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all text-slate-900" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-teal-700 text-white font-semibold py-3 rounded-lg hover:bg-teal-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-700">
                Submit Inquiry
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-teal-50 p-6 rounded-xl border border-teal-100 md:hidden">
                <h3 className="font-bold text-teal-900 mb-2">Ready to visit?</h3>
                <p className="text-teal-700 mb-4 text-sm">Schedule a consultation with our experts today.</p>
                <button 
                  onClick={openBooking}
                  className="w-full flex justify-center items-center gap-2 px-4 py-2 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                    <CalendarCheck size={18} /> Book Appointment
                </button>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h2>
              <p className="text-slate-700 mb-8">
                Our administrative staff is available to answer your calls and emails during business hours. For medical emergencies, please dial emergency services immediately.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-teal-100 p-3 rounded-lg mr-4">
                  <MapPin className="text-teal-700" size={24} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Hospital Address</h3>
                  <p className="text-slate-700">123 Wellness Avenue, Medical District<br />Abuja, Nigeria</p>
                </div>
              </div>

              <div className="flex items-start">
                 <div className="bg-teal-100 p-3 rounded-lg mr-4">
                  <Phone className="text-teal-700" size={24} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Phone</h3>
                  <p className="text-slate-700">+234 123 456 7890</p>
                  <p className="text-slate-600 text-sm mt-1">Mon-Fri: 8am - 6pm</p>
                </div>
              </div>

              <div className="flex items-start">
                 <div className="bg-teal-100 p-3 rounded-lg mr-4">
                  <Mail className="text-teal-700" size={24} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Email</h3>
                  <p className="text-slate-700">info@neuroplusng.com</p>
                </div>
              </div>
              
               <div className="flex items-start">
                 <div className="bg-teal-100 p-3 rounded-lg mr-4">
                  <Clock className="text-teal-700" size={24} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Emergency Hours</h3>
                  <p className="text-slate-700">24/7 Inpatient Intake</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navigation activePage={currentPage} onNavigate={setCurrentPage} onBookNow={openBooking} />
      
      <main className="flex-grow">
        {currentPage === PageView.HOME && renderHome()}
        {currentPage === PageView.ABOUT && renderAbout()}
        {currentPage === PageView.SERVICES && renderServices()}
        {currentPage === PageView.CONTACT && renderContact()}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-1">
               <div className="flex items-center text-white mb-4">
                 <Activity className="h-6 w-6 mr-2 text-teal-500" aria-hidden="true" />
                 <span className="font-bold text-lg">NeuroPlus</span>
               </div>
               <p className="text-sm text-slate-400">Expert psychiatric care delivered with exceptional service and compassion.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setCurrentPage(PageView.ABOUT)} className="hover:text-teal-400 focus:outline-none focus:text-teal-400">About Us</button></li>
                <li><button onClick={() => setCurrentPage(PageView.SERVICES)} className="hover:text-teal-400 focus:outline-none focus:text-teal-400">Services</button></li>
                <li><button onClick={() => setCurrentPage(PageView.CONTACT)} className="hover:text-teal-400 focus:outline-none focus:text-teal-400">Contact</button></li>
              </ul>
            </div>
             <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>Depression Treatment</li>
                <li>Bipolar Disorder</li>
                <li>Addiction Recovery</li>
                <li>Therapy & Counseling</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Patient Rights</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-sm text-center text-slate-500">
            &copy; {new Date().getFullYear()} NeuroPlus Hospital. All rights reserved.
          </div>
        </div>
      </footer>

      <ChatWidget />
      <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
};

export default App;