"use client";

import { motion } from "framer-motion";
import { Target, Users, Award, Heart } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Our Mission",
      description: "To connect passionate individuals with leading brands, creating meaningful partnerships that drive growth and career development."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Our Vision",
      description: "To be the UK's leading brand ambassador recruitment agency, known for excellence, integrity, and career advancement opportunities."
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Our Values",
      description: "Excellence, Integrity, Innovation, and Empowerment guide everything we do at GG GALANI GROUP."
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Our Commitment",
      description: "We're committed to providing our ambassadors with competitive compensation, ongoing training, and clear career progression paths."
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-black via-purple-900/20 to-black">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            About GG GALANI GROUP
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            We are a premier brand ambassador recruitment agency with years of experience connecting 
            talented individuals with world-class brands. Our proven track record speaks for itself.
          </motion.p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-8">Who We Are</h2>
              <div className="space-y-4 text-gray-300 text-lg">
                <p>
                  GG GALANI GROUP was founded with a simple mission: to bridge the gap between 
                  ambitious individuals seeking rewarding careers and brands needing authentic representation.
                </p>
                <p>
                  With offices across the UK and a growing network of brand partners, we've helped 
                  hundreds of people launch their careers in marketing and brand representation.
                </p>
                <p>
                  Our team brings together decades of experience in marketing, recruitment, and 
                  brand management to ensure both our ambassadors and partner brands achieve success.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="grid gap-6"
            >
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gray-900 p-6 rounded-2xl border border-gray-800 hover:border-purple-500 transition group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-purple-400 group-hover:scale-110 transition">
                      {value.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 text-white">{value.title}</h3>
                      <p className="text-gray-400">{value.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}