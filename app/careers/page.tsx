"use client";

import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Users, TrendingUp, Clock } from "lucide-react";
import Link from "next/link";

export default function CareersPage() {
  const positions = [
    {
      title: "Brand Ambassador",
      type: "Full-time / Part-time",
      location: "Nationwide",
      description: "Represent leading brands at events, retail locations, and promotional activities.",
      requirements: ["Excellent communication skills", "Positive attitude", "No experience required"]
    },
    {
      title: "Team Leader",
      type: "Full-time",
      location: "Major Cities",
      description: "Lead and motivate a team of brand ambassadors, ensuring campaign success.",
      requirements: ["6+ months experience", "Leadership skills", "Campaign management"]
    },
    {
      title: "Field Manager",
      type: "Full-time",
      location: "Regional",
      description: "Oversee multiple campaigns and teams across your region.",
      requirements: ["1+ year experience", "Management experience", "Travel flexibility"]
    },
  ];

  const process = [
    { step: "1", title: "Apply Online", description: "Submit your application through our website" },
    { step: "2", title: "Phone Interview", description: "Quick chat to learn more about you" },
    { step: "3", title: "In-Person Meeting", description: "Meet the team and learn about opportunities" },
    { step: "4", title: "Training & Start", description: "Complete training and begin your journey" },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-black via-purple-900/20 to-black">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551830417-bc0f761a16b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Join Our Team
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Start your career with GG GALANI GROUP. No experience necessary - we provide comprehensive 
            training and support to help you succeed as a brand ambassador.
          </motion.p>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-center mb-16"
          >
            Current Opportunities
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {positions.map((position, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-purple-500 transition"
              >
                <h3 className="text-2xl font-bold mb-2 text-white">{position.title}</h3>
                <div className="flex items-center space-x-4 text-gray-400 mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {position.type}
                  </span>
                  <span>{position.location}</span>
                </div>
                <p className="text-gray-300 mb-6">{position.description}</p>
                <div className="space-y-2 mb-6">
                  {position.requirements.map((req, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-gray-400">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{req}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-full font-medium transition inline-flex items-center gap-2 w-full justify-center"
                >
                  Apply Now <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-center mb-16"
          >
            Our Hiring Process
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4 mx-auto">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}