
import React from 'react';
import { motion } from 'framer-motion';

const CTA: React.FC = () => {
  const whatsappInquiry = "https://wa.me/918305838352?text=Hi, I would like to book a free 1-on-1 counseling session.";

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Ready to Secure Your Future?
            </h2>
            <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto opacity-90">
              Join thousands of successful aspirants who achieved their goals with our expert guidance. 
              Book your free 1-on-1 counseling session today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a 
                href={whatsappInquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 bg-white text-blue-700 rounded-2xl font-bold text-xl hover:bg-blue-50 transition-all shadow-xl hover:shadow-white/20 transform hover:-translate-y-1"
              >
                Book Free Counseling
              </a>
              <a 
                href="https://wa.me/918305838352?text=Hi, can I get the latest brochure for the academy?"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 bg-transparent border-2 border-white/50 text-white rounded-2xl font-bold text-xl hover:bg-white/10 transition-all"
              >
                Download Brochure
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
