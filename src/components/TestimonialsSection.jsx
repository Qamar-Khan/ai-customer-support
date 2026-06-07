import React from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';

const testimonials = [
  {
    name: "Ayesha Khan",
    role: "E-commerce Founder",
    text: "This AI system completely changed how we handle customer queries. Response time dropped from hours to seconds.",
    rating: 5,
  },
  {
    name: "Ali Raza",
    role: "SaaS Product Manager",
    text: "Incredible automation. We reduced support workload by 70% using this AI workflow setup.",
    rating: 5,
  },
  {
    name: "Sara Malik",
    role: "Startup Owner",
    text: "The integration with our existing tools was seamless. It feels like having a full support team 24/7.",
    rating: 5,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const TestimonialsSection = () => {
  return (
    <section className="relative py-20 bg-slate-50 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50 to-white opacity-70" />

      <div className="relative max-w-6xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Trusted by Modern Businesses
          </h2>
          <p className="text-slate-600 mt-3 max-w-2xl mx-auto">
            See how founders and teams are transforming their customer support with AI automation.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition"
            >
              {/* Stars */}
              <div className="flex gap-1 text-yellow-400 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-700 mb-6 leading-relaxed">
                “{t.text}”
              </p>

              {/* User */}
              <div className="border-t pt-4">
                <h4 className="font-semibold text-slate-900">{t.name}</h4>
                <p className="text-sm text-slate-500">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Trust Bar */}
        <div className="mt-16 text-center text-sm text-slate-500">
          Used by startups, freelancers, and SaaS companies worldwide
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;