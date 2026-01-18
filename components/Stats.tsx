
import React from 'react';
import { motion } from 'framer-motion';
import { Users, Trophy, GraduationCap, Calendar } from 'lucide-react';

const Stats: React.FC = () => {
  const stats = [
    { icon: <Users className="w-8 h-8" />, label: "Students Trained", value: "50,000+" },
    { icon: <Trophy className="w-8 h-8" />, label: "Selections Overall", value: "12,400+" },
    { icon: <Calendar className="w-8 h-8" />, label: "Years Experience", value: "15+" },
    { icon: <GraduationCap className="w-8 h-8" />, label: "Expert Faculty", value: "120+" },
  ];

  return (
    <div className="relative -mt-10 z-30 max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 glass p-8 md:p-12 rounded-[2rem] shadow-2xl border-white">
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center"
          >
            <div className="mb-4 text-blue-600 bg-blue-50 p-3 rounded-2xl">
              {stat.icon}
            </div>
            <div className="text-2xl md:text-3xl font-extrabold text-blue-900 mb-1">{stat.value}</div>
            <div className="text-sm font-medium text-slate-500">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Stats;
