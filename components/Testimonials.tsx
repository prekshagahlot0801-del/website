
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    { name: "Rahul Sharma", rank: "UPSC 2023 - AIR 42", text: "The mentorship at S.L. Academy was the game changer. The personalized feedback on my answers helped me improve my score drastically.", avatar: "https://picsum.photos/seed/stu1/100/100" },
    { name: "Priya Verma", rank: "SBI PO 2024 Selection", text: "Regular mock tests and real-time analysis gave me the confidence to face the exam. The shortcuts taught in math were incredibly helpful.", avatar: "https://picsum.photos/seed/stu2/100/100" },
    { name: "Amit Patel", rank: "IIT-JEE 2024 Qualifier", text: "The faculty here doesn't just teach subjects; they teach you how to think and solve complex problems under pressure.", avatar: "https://picsum.photos/seed/stu3/100/100" },
  ];

  return (
    <section id="testimonials" className="py-24 bg-blue-900 overflow-hidden relative scroll-mt-24">
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="grid grid-cols-12 h-full">
          {[...Array(24)].map((_, i) => (
            <div key={i} className="border-r border-b border-white" />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h4 className="text-blue-300 font-bold uppercase tracking-widest text-sm mb-4">Testimonials</h4>
          <h2 className="text-4xl font-extrabold text-white mb-6">Success Stories from Our Alumni</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white/10 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/10 relative overflow-hidden"
            >
              <Quote className="absolute -top-4 -right-4 w-24 h-24 text-white/5" />
              <div className="flex items-center space-x-1 mb-4 text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-blue-100 text-lg mb-8 italic leading-relaxed">"{item.text}"</p>
              <div className="flex items-center space-x-4">
                <img src={item.avatar} alt={item.name} className="w-14 h-14 rounded-full border-2 border-blue-400" />
                <div>
                  <h4 className="text-white font-bold text-lg">{item.name}</h4>
                  <p className="text-blue-300 text-sm font-semibold">{item.rank}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
