
import React from 'react';
import { GraduationCap, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Courses', href: '#courses' },
    { name: 'Features', href: '#features' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const newsletterWhatsappLink = "https://wa.me/919649000091?text=Hi! I want to join your newsletter and stay updated with admission news.";

  return (
    <footer className="bg-white pt-20 pb-10 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-blue-900">
                DHANYWAD <span className="text-blue-500">INSTITUTE</span>
              </span>
            </div>
            <p className="text-slate-500 leading-relaxed mb-8 pr-4 text-sm">
              S.L. Classes Now - Recognized by Rajasthan Govt for RS-CIT. Providing quality distance education and academic coaching in Ajmer.
            </p>
          </div>

          <div>
            <h4 className="text-blue-900 font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-slate-500 hover:text-blue-600 font-medium transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-blue-900 font-bold text-lg mb-6">Top Programs</h4>
            <ul className="space-y-4">
              {['RS-CIT', 'Distance B.A/B.COM', 'Distance MBA/MCA', 'English Spoken', 'School Coaching'].map((item) => (
                <li key={item}>
                  <a href="#courses" className="text-slate-500 hover:text-blue-600 font-medium transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-blue-900 font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-slate-500 mb-6 text-sm">Stay updated with the latest university admission news.</p>
            <div className="relative">
              <input type="email" placeholder="Email address" className="w-full px-5 py-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              <a 
                href={newsletterWhatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-2 top-2 bottom-2 px-4 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all flex items-center justify-center text-xs"
              >
                Join
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>© 2024 Dhanywad Institute (SL Classes). All rights reserved.</p>
          <div className="flex items-center mt-4 md:mt-0">
            <span className="flex items-center">Made with <Heart className="w-4 h-4 mx-1 text-red-500 fill-current" /> for learners</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
