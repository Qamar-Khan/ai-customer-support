import React from 'react';
import { motion } from 'framer-motion';
import {
  FaRobot,
  FaClock,
  FaComments,
  FaChartLine,
} from 'react-icons/fa';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 text-white">

      {/* Background Blur Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-400 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-400 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 py-24 lg:py-32">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-4 py-2 mb-6">
              <FaRobot />
              <span className="text-sm">
                AI-Powered Customer Support
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Automate Customer Support
              <span className="block text-cyan-300">
                With AI
              </span>
            </h1>

            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-xl">
              Reduce response times, automate repetitive
              questions, generate leads, and provide
              24/7 customer support using AI automation.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <button className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold shadow-lg hover:scale-105 transition-all duration-300">
                Get Started
              </button>

              <button className="border border-white/30 bg-white/10 backdrop-blur-lg px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300">
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 border border-white/10">
                <h3 className="text-3xl font-bold">10K+</h3>
                <p className="text-sm text-blue-100">
                  Conversations
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 border border-white/10">
                <h3 className="text-3xl font-bold">95%</h3>
                <p className="text-sm text-blue-100">
                  Faster Replies
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 border border-white/10">
                <h3 className="text-3xl font-bold">24/7</h3>
                <p className="text-sm text-blue-100">
                  Availability
                </p>
              </div>

            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >

            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-md mx-auto">

              {/* Chat Header */}
              <div className="bg-blue-600 text-white px-5 py-4 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">
                    AI Support Assistant
                  </h3>
                  <p className="text-xs text-blue-100">
                    Online
                  </p>
                </div>

                <FaRobot size={22} />
              </div>

              {/* Chat Messages */}
              <div className="p-5 space-y-4 bg-slate-50">

                <div className="flex justify-start">
                  <div className="bg-blue-100 text-blue-900 rounded-2xl px-4 py-3 shadow max-w-xs">
                    Hi 👋 How can I help you today?
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="bg-blue-600 text-white rounded-2xl px-4 py-3 max-w-xs">
                    How can I track my order?
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="bg-blue-100 text-blue-900 rounded-2xl px-4 py-3 shadow max-w-xs">
                    You can track your order using the
                    tracking link sent to your email.
                  </div>
                </div>

              </div>
            </div>

            {/* Floating Cards */}

            <div className="hidden md:block absolute -left-10 top-10 bg-white text-slate-700 p-4 rounded-2xl shadow-xl">
              <FaClock className="text-blue-600 mb-2" />
              <p className="font-semibold">
                24/7 Support
              </p>
            </div>

            <div className="hidden md:block absolute -right-10 bottom-20 bg-white text-slate-700 p-4 rounded-2xl shadow-xl">
              <FaComments className="text-green-600 mb-2" />
              <p className="font-semibold">
                Instant Replies
              </p>
            </div>

            <div className="hidden md:block absolute right-10 -bottom-8 bg-white text-slate-700 p-4 rounded-2xl shadow-xl">
              <FaChartLine className="text-purple-600 mb-2" />
              <p className="font-semibold">
                More Leads
              </p>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;