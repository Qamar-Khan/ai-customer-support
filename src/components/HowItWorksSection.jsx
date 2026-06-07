import React from 'react';
import {
  FaComments,
  FaRobot,
  FaPaperPlane,
} from 'react-icons/fa';

const steps = [
  {
    icon: <FaComments size={28} />,
    title: 'Customer Sends Message',
    description:
      'Customers contact your business through website chat, WhatsApp, or support channels.',
  },
  {
    icon: <FaRobot size={28} />,
    title: 'AI Processes Request',
    description:
      'The AI analyzes intent, understands context, and searches relevant information instantly.',
  },
  {
    icon: <FaPaperPlane size={28} />,
    title: 'Instant Response',
    description:
      'Customers receive accurate answers within seconds, improving satisfaction and engagement.',
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">

          <span className="text-blue-600 font-semibold uppercase tracking-wider">
            How It Works
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4 mb-6">
            AI Support In Three Simple Steps
          </h2>

          <p className="text-lg text-slate-600">
            Our automation system handles customer conversations
            from start to finish without requiring manual intervention.
          </p>

        </div>

        {/* Steps */}
        <div className="grid lg:grid-cols-3 gap-10 relative">

          {/* Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-16 left-0 w-full h-1 bg-slate-200 -z-10"></div>

          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-slate-50 border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >

              {/* Step Number */}
              <div className="absolute -top-5 left-8 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold shadow-lg">
                {index + 1}
              </div>

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6 mt-4">
                {step.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-slate-800 mb-4">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-slate-600 leading-relaxed">
                {step.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default HowItWorksSection;