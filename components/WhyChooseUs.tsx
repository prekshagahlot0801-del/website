
import React from 'react';
import { motion } from 'framer-motion';
import { Users, BookText, BarChart3, Fingerprint, Lightbulb, UserCheck } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const features = [
    { title: "Expert Faculty", desc: "Learn from top educators and subject matter experts.", icon: <Users /> },
    { title: "Updated Material", desc: "Curated study notes based on the latest exam patterns.", icon: <BookText /> },
    { title: "Mock Tests", desc: "Weekly performance analysis with detailed feedback reports.", icon: <BarChart3 /> },
    { title: "Personal Mentorship", desc: "Individual doubt-clearing sessions and career guidance.", icon: <Fingerprint /> },
    { title: "Modern Labs", desc: "High-tech computer labs for online practice and RS-CIT.", icon: <Lightbulb /> },
    { title: "Success Record", desc: "Consistent results with top ranks in various national exams.", icon: <UserCheck /> },
  ];

  return (
    <section id="features" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Why Choose Us</h4>
          <h2 className="text-4xl font-extrabold text-blue-900 mb-6 leading-tight">Your Success is Our Priority</h2>
          <p className="text-slate-600 text-lg">We provide more than just classes; we provide a clear pathway to your government career.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center text-center p-6"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
                {React.cloneElement(feature.icon as React.ReactElement, { className: "w-8 h-8" })}
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
