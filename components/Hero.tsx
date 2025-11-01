import React from 'react';

const Hero: React.FC = () => {
  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="bg-white">
      <div className="container mx-auto px-6 py-24 md:py-32 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
          Streamline Your Finances with Expert Tax Solutions
        </h1>
        <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
          ARMBIZ TAX provides reliable and efficient tax services for individuals and businesses. Let us handle the complexity, so you can focus on what matters most.
        </p>
         <p className="mt-4 text-md md:text-lg text-slate-500 max-w-3xl mx-auto">
          Led by Muhammad Arshad (FCPA), we offer personalized and expert service.
        </p>
        <div className="mt-10">
          <button 
            onClick={scrollToServices}
            className="bg-sky-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-sky-700 transition-transform transform hover:scale-105 duration-300 shadow-lg">
            Explore Our Services
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;