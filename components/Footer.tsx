import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="container mx-auto px-6 py-8 text-center">
        <h3 className="text-xl font-bold text-white mb-2">ARMBIZ TAX</h3>
        <p>MUHAMMAD ARSHAD (FCPA)</p>
        <p className="mt-2">Plot No. 68, Pakistan Town Commercial Area, Islamabad, Pakistan</p>
        <div className="flex justify-center items-center space-x-6 my-4">
            <a href="mailto:armbiztax@gmail.com" className="hover:text-sky-400 transition-colors">armbiztax@gmail.com</a>
            <span className="text-slate-600">|</span>
            <a href="tel:03025029867" className="hover:text-sky-400 transition-colors">0302-5029867</a>
        </div>
        <p className="text-sm">&copy; {new Date().getFullYear()} ARMBIZ TAX. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;