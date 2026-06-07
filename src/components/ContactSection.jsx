import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaEnvelope, FaUser } from 'react-icons/fa';

const ContactSection = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      // Future API integration point:
      // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) });

      await new Promise((res) => setTimeout(res, 1200)); // mock delay

      setStatus('Message sent successfully!');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('Something went wrong. Try again.');
    }

    setLoading(false);
  };

  return (
    <section className="relative py-24 bg-white overflow-hidden">

      {/* Background Blur */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-slate-50" />

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Let’s Build Your AI Support System
          </h2>

          <p className="text-slate-600 mt-4 leading-relaxed">
            Get in touch to integrate AI-powered customer support automation into your business.
            We help startups and SaaS companies reduce support workload and increase response speed.
          </p>

          <div className="mt-8 space-y-3 text-slate-700">
            <p>⚡ Fast AI response automation setup</p>
            <p>🔗 Integration with WhatsApp, Web, CRM</p>
            <p>📊 Smart lead capture & tracking</p>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white border border-slate-200 rounded-2xl shadow-lg p-8"
        >
          <h3 className="text-xl font-semibold text-slate-900 mb-6">
            Contact Us
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name */}
            <div className="relative">
              <FaUser className="absolute top-3 left-3 text-slate-400" />
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Email */}
            <div className="relative">
              <FaEnvelope className="absolute top-3 left-3 text-slate-400" />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Message */}
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your project..."
              rows="4"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition"
            >
              <FaPaperPlane />
              {loading ? 'Sending...' : 'Send Message'}
            </button>

            {/* Status */}
            {status && (
              <p className="text-sm text-center mt-2 text-slate-600">
                {status}
              </p>
            )}
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default ContactSection;