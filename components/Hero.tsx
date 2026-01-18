
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, GraduationCap } from 'lucide-react';

const Hero: React.FC = () => {
  const whatsappLink = "https://wa.me/919649000091?text=Hi! I want to take admission at Dhanywad Institute for the 2026-27 session.";
  const counselingLink = "https://wa.me/919649000091?text=I'd like to book a free career counseling session at SL Classes.";

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#f8fbff] scroll-mt-24">
      {/* Visual Accents */}
      <div className="absolute top-40 right-10 w-80 h-80 bg-blue-400/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-indigo-400/10 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-50 text-red-600 text-xs font-extrabold mb-8 tracking-[0.2em] border border-red-100 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 mr-2" />
                ADMISSION OPEN 2026-27
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-extrabold text-blue-900 leading-[1.1] mb-8">
                SL Classes Now <br />
                <span className="gradient-text">Dhanywad Institute</span>
              </h1>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
                <div className="flex items-center px-4 py-2 bg-blue-50 rounded-xl border border-blue-100">
                  <GraduationCap className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-blue-800 font-bold text-sm">Top A+ Rank University Partner</span>
                </div>
              </div>

              <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Empowering Ajmer since 2008 with Rajasthan Govt recognized RS-CIT and Top-tier Distance Education Degrees. 
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/20 hover:shadow-blue-500/40 transform hover:-translate-y-1 flex items-center justify-center group"
                >
                  Apply for 2026-27
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href={counselingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-10 py-5 bg-white text-blue-700 border-2 border-blue-100 rounded-2xl font-bold text-lg hover:border-blue-600 transition-all hover:bg-blue-50 text-center shadow-lg shadow-blue-900/5"
                >
                  Free Counseling
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(30,64,175,0.2)] border-[12px] border-white ring-1 ring-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1470&auto=format&fit=crop" 
                alt="Students Collaboration"
                className="w-full h-[550px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8">
                <div className="glass p-6 rounded-2xl border-white/40 shadow-2xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                      <Sparkles className="text-white w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">Excellence Since 2008</h3>
                      <p className="text-blue-100/80 text-sm">Join the top-rated academy in Ajay Nagar, Ajmer</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Float Elements */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-6 bg-amber-400 text-blue-900 p-6 rounded-3xl shadow-2xl z-20"
            >
              <div className="text-3xl font-black">A+ Rank</div>
              <div className="text-[10px] font-bold uppercase tracking-widest opacity-80">University Status</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
