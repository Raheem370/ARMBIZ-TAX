import React from 'react';

const Header: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-slate-900">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>ARMBIZ TAX</a>
        </div>
        <nav className="hidden md:flex space-x-8">
          <button onClick={() => scrollToSection('services')} className="text-slate-600 hover:text-sky-600 transition-colors duration-300">Services</button>
          <button onClick={() => scrollToSection('ask-us')} className="text-slate-600 hover:text-sky-600 transition-colors duration-300">Ask an Expert</button>
        </nav>
        <button onClick={() => scrollToSection('ask-us')} className="md:hidden bg-sky-600 text-white px-4 py-2 rounded-lg hover:bg-sky-700 transition-colors duration-300">
          Ask Us
        </button>
      </div>
    </header>
  );
};

export default Header;