import React from 'react';
import type { Service } from '../types';

const services: Service[] = [
  {
    name: "Personal Tax Filing",
    description: "For individuals and families looking for accurate and timely tax return preparation in Pakistan.",
    price: "PKR 3,000",
    features: [
      "Income Tax Return Filing", 
      "Wealth Statement Preparation", 
      "Handling FBR Notices",
      "Tax Planning & Advisory",
      "Capital Gains Tax Calculation"
    ]
  },
  {
    name: "GST Tax Return",
    description: "Monthly GST return filing for businesses to ensure compliance with tax regulations.",
    price: "PKR 7,000 / month",
    features: [
      "Monthly Return Filing", 
      "Input/Output Tax Adjustment", 
      "Sales Tax Registration (STRN)", 
      "Sales Tax Refund Processing",
      "Compliance Advisory"
    ]
  },
  {
    name: "Company Registration & Compliance",
    description: "Complete assistance with company incorporation, NTN, PRA registration, and other legal compliance.",
    price: "Custom Quote",
    features: [
      "Company/AOP/Partnership Registration", 
      "National Tax Number (NTN)", 
      "PRA/SRB/KPRA Registration", 
      "Corporate Secretarial Services",
      "Annual Compliance Filings"
    ]
  },
  {
    name: "Accounting & Bookkeeping",
    description: "Maintain accurate financial records for your business, ensuring you're always audit-ready.",
    price: "Custom Quote",
    features: [
        "Monthly & Quarterly Bookkeeping",
        "Financial Statement Preparation",
        "Bank Account Reconciliation",
        "Payroll Management Services",
        "Custom Financial Reporting"
    ]
  }
];

const CheckIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);


const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-8 flex flex-col">
    <h3 className="text-2xl font-bold text-slate-900">{service.name}</h3>
    <p className="mt-2 text-slate-600 flex-grow">{service.description}</p>
    {service.price === 'Custom Quote' ? (
      <p className="text-3xl font-bold text-slate-900 my-6">
        Contact for Price
      </p>
    ) : (
      <p className="text-4xl font-extrabold text-slate-900 my-6">
        <span className="text-lg font-medium text-slate-500 align-top">Starting at </span>
        {service.price}
      </p>
    )}
    <ul className="space-y-4 mb-8">
      {service.features.map((feature, index) => (
        <li key={index} className="flex items-center">
          <CheckIcon />
          <span className="ml-3 text-slate-700">{feature}</span>
        </li>
      ))}
    </ul>
    <button className="mt-auto bg-slate-900 text-white font-bold py-3 px-6 rounded-lg hover:bg-slate-700 transition-colors duration-300 w-full">
      Get Started
    </button>
  </div>
);

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-slate-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-slate-900">Our Services</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Transparent pricing for powerful tax solutions. Choose the plan that's right for you.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;