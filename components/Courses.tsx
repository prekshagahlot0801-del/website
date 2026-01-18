
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Monitor, 
  GraduationCap, 
  Laptop, 
  Briefcase, 
  Languages,
  Users,
  Award,
  BookCheck,
  ArrowRight
} from 'lucide-react';

const Courses: React.FC = () => {
  // Category 1: RS-CIT & Skills (Based on Red/Green flyer sections)
  const rsCitSection = [
    { 
      title: "RS-CIT Computer Training", 
      desc: "Govt. of Rajasthan recognized. Covers Basic, Tally with GST, DTP, HTML, and Python.", 
      icon: <Monitor />,
      tags: ["Govt Approved", "Technical"]
    },
    { 
      title: "English & Spoken Skills", 
      desc: "Specialized courses in Spoken English, Grammar, and Literature excellence.", 
      icon: <Languages />,
      tags: ["Communication", "Academic"]
    },
    { 
      title: "School Coaching", 
      desc: "Excellence for 2nd to 10th (All Subjects) and 11th-12th Arts foundation.", 
      icon: <Users />,
      tags: ["Schooling", "Boards"]
    }
  ];

  // Category 2: Distance Education (Based on Blue/Gold flyer section)
  const distanceSection = [
    { 
      title: "Under Graduate (UG)", 
      desc: "Flexible Degree programs: B.A, B.B.A, B.COM, and B.C.A via Distance Mode.", 
      icon: <GraduationCap />,
      tags: ["Degree", "Online Mode"]
    },
    { 
      title: "Post Graduate (PG)", 
      desc: "Advanced Professional degrees: M.A, M.B.A, M.COM, and M.C.A.", 
      icon: <Award />,
      tags: ["Master's", "Career Push"]
    },
    { 
      title: "Diploma Programs", 
      desc: "Specialized career-oriented diplomas including P.G.D.C.A and more.", 
      icon: <BookCheck />,
      tags: ["Diploma", "Professional"]
    }
  ];

  const getWhatsappLink = (courseName: string) => {
    return `https://wa.me/919649000091?text=Hi! I am interested in ${encodeURIComponent(courseName)} at Dhanywad Institute. Please provide more details.`;
  };

  return (
    <section id="courses" className="py-24 bg-slate-50 relative overflow-hidden scroll-mt-24">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-[120px] -z-0" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-100/30 rounded-full blur-[120px] -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h4 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4"
          >
            Admissions Open 2026-27
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-6 leading-tight"
          >
            Categorized Programs <br /> For <span className="text-blue-600">Every Aspirant</span>
          </motion.h2>
          <p className="text-slate-600 text-lg">Whether you seek digital literacy or a university degree, we have the right path for you.</p>
        </div>

        {/* Category 1: RS-CIT & Professional */}
        <div className="mb-24">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div className="flex items-center space-x-4">
              <div className="h-10 w-2 bg-red-600 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.3)]" />
              <h3 className="text-3xl font-extrabold text-blue-900">RS-CIT & Local Skills</h3>
            </div>
            <span className="px-4 py-2 bg-red-50 text-red-600 text-xs font-bold rounded-full border border-red-100">
              LEARN NEW SKILLS
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {rsCitSection.map((course, idx) => (
              <CourseCard key={idx} course={course} idx={idx} link={getWhatsappLink(course.title)} accent="red" />
            ))}
          </div>
        </div>

        {/* Category 2: Distance Education */}
        <div className="mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div className="flex items-center space-x-4">
              <div className="h-10 w-2 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.3)]" />
              <div>
                <h3 className="text-3xl font-extrabold text-blue-900">Distance Education Degrees</h3>
                <p className="text-blue-600 font-semibold text-sm mt-1">Partnered with Top A+ Rank Universities</p>
              </div>
            </div>
            <span className="px-4 py-2 bg-blue-50 text-blue-600 text-xs font-bold rounded-full border border-blue-100">
              COMPLETE YOUR DEGREE
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {distanceSection.map((course, idx) => (
              <CourseCard key={idx} course={course} idx={idx} link={getWhatsappLink(course.title)} accent="blue" />
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="inline-block glass px-8 py-6 rounded-[2rem] border-blue-100 shadow-xl"
          >
            <p className="text-blue-900 font-bold mb-0">Take Admission in the Top A+ University with Dhanywad Institute</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const CourseCard = ({ course, idx, link, accent }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: idx * 0.1 }}
    whileHover={{ y: -10 }}
    className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col items-start group relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/10"
  >
    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 ${
      accent === 'red' 
      ? 'bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white' 
      : 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'
    }`}>
      {React.cloneElement(course.icon as React.ReactElement, { className: "w-8 h-8" })}
    </div>
    
    <div className="flex flex-wrap gap-2 mb-4">
      {course.tags.map((tag: string) => (
        <span key={tag} className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1.5 bg-slate-50 text-slate-500 rounded-lg border border-slate-100">
          {tag}
        </span>
      ))}
    </div>

    <h4 className="text-xl font-bold text-blue-900 mb-3 group-hover:text-blue-600 transition-colors">{course.title}</h4>
    <p className="text-slate-500 mb-8 leading-relaxed text-sm">{course.desc}</p>
    
    <a 
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={`mt-auto inline-flex items-center font-bold text-sm tracking-wide transition-all ${
        accent === 'red' ? 'text-red-600 hover:text-red-700' : 'text-blue-600 hover:text-blue-700'
      }`}
    >
      Enroll Now
      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </a>
    
    {/* Decorative Watermark */}
    <div className="absolute -bottom-6 -right-6 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-500 transform group-hover:scale-110">
      {React.cloneElement(course.icon as React.ReactElement, { className: "w-40 h-40" })}
    </div>
  </motion.div>
);

export default Courses;
