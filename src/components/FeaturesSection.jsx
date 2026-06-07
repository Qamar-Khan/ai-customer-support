import React from 'react';
import {
  FaRobot,
  FaWhatsapp,
  FaDatabase,
  FaChartBar,
  FaHeadset,
  FaBolt,
} from 'react-icons/fa';

const features = [
  {
    icon: <FaRobot size={30} />,
    title: 'AI-Powered Support',
    description:
      'Provide instant intelligent responses to customer questions without human intervention.',
  },
  {
    icon: <FaWhatsapp size={30} />,
    title: 'WhatsApp Automation',
    description:
      'Automate customer conversations, FAQs, lead generation, and follow-ups through WhatsApp.',
  },
  {
    icon: <FaDatabase size={30} />,
    title: 'CRM Integration',
    description:
      'Store customer data automatically and sync conversations with your CRM systems.',
  },
  {
    icon: <FaChartBar size={30} />,
    title: 'Analytics Dashboard',
    description:
      'Track customer interactions, support performance, and business insights in real time.',
  },
  {
    icon: <FaHeadset size={30} />,
    title: '24/7 Availability',
    description:
      'Never miss a customer inquiry with round-the-clock automated support.',
  },
  {
    icon: <FaBolt size={30} />,
    title: 'Instant Responses',
    description:
      'Reduce response times from hours to seconds and improve customer satisfaction.',
  },
];

const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="group bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:-translate-y-2">
      
      <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>

      <h3 className="text-xl font-bold text-slate-800 mb-4">
        {title}
      </h3>

      <p className="text-slate-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

const FeaturesSection = () => {
  return (
    <section
      id="features"
      className="py-24 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="text-blue-600 font-semibold uppercase tracking-wider">
            Features
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4 mb-6">
            Everything You Need To Automate Customer Support
          </h2>

          <p className="text-lg text-slate-600">
            Build smarter customer experiences using AI automation,
            WhatsApp integrations, CRM connectivity, and intelligent workflows.
          </p>

        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;