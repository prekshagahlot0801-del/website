
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: 'Select a course',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `*Inquiry for Dhanywad Institute*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Course:* ${formData.course}%0A*Message:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/919649000091?text=${text}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Contact Us</h4>
            <h2 className="text-4xl font-extrabold text-blue-900 mb-8 leading-tight">Visit Once at Our Center</h2>
            <p className="text-slate-600 mb-10 text-lg">Your gateway to top university degrees and digital literacy in Ajmer.</p>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-blue-900">Phone</h4>
                  <a href="tel:+919649000091" className="block text-slate-600 font-medium hover:text-blue-600 transition-colors">+91 96490-00091</a>
                  <a href="tel:+919460090500" className="block text-slate-600 font-medium hover:text-blue-600 transition-colors">+91 94600-90500</a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-blue-900">Email</h4>
                  <a href="mailto:dhanywadinstituteajmer@gmail.com" className="block text-slate-600 font-medium hover:text-blue-600 transition-colors text-sm">dhanywadinstituteajmer@gmail.com</a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-blue-900">Main Campus</h4>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    House No 3, Sant Kanwar Colony, <br />
                    Ajay Nagar, Ajmer 305001 (RAJ)
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-100"
            >
              <form onSubmit={handleWhatsAppSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                    placeholder="Enter your name" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                    placeholder="Mobile number" 
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Interested Course</label>
                  <select 
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
                  >
                    <option disabled>Select a course</option>
                    <option>RS-CIT Computer</option>
                    <option>Distance UG (BA/BBA/BCA)</option>
                    <option>Distance PG (MA/MBA/MCA)</option>
                    <option>School Coaching (2nd-12th)</option>
                    <option>English Spoken / Grammar</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <button 
                    type="submit"
                    className="w-full py-5 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center shadow-lg"
                  >
                    Send Inquiry to SL Classes
                    <Send className="ml-2 w-5 h-5" />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
