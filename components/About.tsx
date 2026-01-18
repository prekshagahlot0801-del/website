
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  const whatsappAboutLink = "https://wa.me/918305838352?text=Hi! I'd like to know more about the history and success stories of S.L. Global Excellence Academy.";

  return (
    <section id="about" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1470&auto=format&fit=crop" 
                alt="Institute"
                className="rounded-[2rem] shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-600 rounded-[2rem] -z-0 opacity-10" />
              <div className="absolute top-10 -left-10 w-24 h-24 bg-amber-400 rounded-full blur-2xl opacity-20" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">About the Institute</h4>
            <h2 className="text-4xl font-extrabold text-blue-900 mb-6 leading-tight">
              Empowering Aspirants with <br /> 
              <span className="text-blue-500 underline decoration-blue-100 underline-offset-8">Academic Excellence</span>
            </h2>
            <p className="text-slate-600 mb-8 leading-relaxed text-lg">
              Since our inception in 2008, S.L. Global Excellence Academy has been at the forefront of competitive exam training. We provide a holistic learning environment that combines traditional pedagogy with modern technological tools.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                "Highly experienced PhD & Ex-Bureaucrat faculty members",
                "Personalized 1-on-1 mentorship for all students",
                "Advanced AI-driven mock testing platform",
                "Interactive hybrid classrooms (Offline + Online)"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className="mt-1 flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <a 
              href={whatsappAboutLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-blue-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg hover:shadow-blue-200"
            >
              Inquire About Our Story
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
