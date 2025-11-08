"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { Send, Mail, Phone, MapPin, Upload, FileText, X, Briefcase, Target, Users, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function ApplyPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    availability: '',
    message: ''
  });
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Application submitted:', { ...formData, file });
    alert('Thank you for your application! We will review it and contact you within 24 hours.');
    setFormData({ name: '', email: '', phone: '', position: '', experience: '', availability: '', message: '' });
    setFile(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      const maxSize = 5 * 1024 * 1024;

      if (!validTypes.includes(selectedFile.type)) {
        alert('Please upload a PDF or Word document (DOC/DOCX)');
        return;
      }

      if (selectedFile.size > maxSize) {
        alert('File size must be less than 5MB');
        return;
      }

      setFile(selectedFile);
    }
  };

  const removeFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const positions = [
    'Sales Development Representative',
    'Junior Sales Executive', 
    'Sales Programmer',
    'Business Development Representative',
    'Sales Team Lead',
    'Other (Specify in message)'
  ];

  const experienceLevels = [
    'No experience (We provide training!)',
    '0-1 years',
    '1-3 years', 
    '3-5 years',
    '5+ years'
  ];

  const availabilityOptions = [
    'Immediately',
    'Within 2 weeks',
    'Within 1 month',
    'Within 3 months',
    'To be discussed'
  ];

  return (
    <main className="min-h-screen bg-gray-900 text-white pt-24 pb-12 px-6 relative">
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")',
        }}>
        <div className="absolute inset-0 bg-black/70 z-0"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            Join Our Team
          </h1>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed">
            Start your sales career with us. No experience needed - we provide complete training and uncapped earning potential.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Benefits Sidebar - Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1 space-y-6"
          >
            {/* Why Join Us */}
            <div className="bg-gradient-to-br from-green-600 to-blue-700 p-8 rounded-2xl shadow-2xl">
              <h3 className="text-2xl font-bold mb-6 text-white">Why Join Our Sales Team?</h3>
              <div className="space-y-4">
                {[
                  { icon: Target, text: 'Complete Sales Training Provided', color: 'text-white' },
                  { icon: Briefcase, text: 'Uncapped Commission Structure', color: 'text-white' },
                  { icon: Users, text: 'Fast Career Progression', color: 'text-white' },
                  { icon: CheckCircle, text: 'No Experience Required', color: 'text-white' },
                  { icon: '💰', text: 'Competitive Base Salary', color: 'text-white' },
                  { icon: '🚀', text: 'Immediate Start Available', color: 'text-white' }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="bg-white/20 p-2 rounded-lg mt-1">
                      {typeof item.icon === 'string' ? (
                        <span className="text-white">{item.icon}</span>
                      ) : (
                        <item.icon size={18} className="text-white" />
                      )}
                    </div>
                    <div>
                      <p className="text-white text-sm">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Response */}
            <div className="bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl border border-green-500/30">
              <h4 className="text-xl font-semibold mb-3 text-green-400">Fast-Track Process</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-gray-300 text-sm">24-hour response time</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-gray-300 text-sm">1-2 interview stages</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-gray-300 text-sm">Immediate start available</span>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-700/50">
              <h4 className="text-xl font-semibold mb-4 text-blue-400">Recruitment Team</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-blue-400" />
                  <span className="text-gray-300 text-sm">recruitment@gggalanigroup.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-green-400" />
                  <span className="text-gray-300 text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-purple-400" />
                  <span className="text-gray-300 text-sm">Slough Headquarters</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Application Form - Right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-700/50 h-full">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                  Apply Now
                </h2>
                <p className="text-gray-300">
                  Complete this quick application form to start your sales career
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-gray-300 font-medium">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300 placeholder-gray-400 outline-none"
                      placeholder="Your Full Name"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-gray-300 font-medium">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300 placeholder-gray-400 outline-none"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-gray-300 font-medium">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300 placeholder-gray-400 outline-none"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-gray-300 font-medium">Position Interested In *</label>
                    <select
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      required
                      className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300 outline-none"
                    >
                      <option value="">Select a position</option>
                      {positions.map((pos) => (
                        <option key={pos} value={pos}>{pos}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-gray-300 font-medium">Sales Experience *</label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      required
                      className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300 outline-none"
                    >
                      <option value="">Select your experience</option>
                      {experienceLevels.map((exp) => (
                        <option key={exp} value={exp}>{exp}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-gray-300 font-medium">Availability *</label>
                    <select
                      name="availability"
                      value={formData.availability}
                      onChange={handleChange}
                      required
                      className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300 outline-none"
                    >
                      <option value="">When can you start?</option>
                      {availabilityOptions.map((avail) => (
                        <option key={avail} value={avail}>{avail}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* File Upload */}
                <div className="space-y-2">
                  <label className="block text-gray-300 font-medium">
                    Upload CV/Resume (Recommended)
                  </label>
                  <div 
                    className="border-2 border-dashed border-gray-600 rounded-xl p-6 text-center transition-all duration-300 cursor-pointer hover:border-green-400 hover:bg-gray-700/30"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                    />
                    {file ? (
                      <div className="flex items-center justify-between bg-gray-700/50 p-4 rounded-lg border border-gray-600">
                        <div className="flex items-center gap-3">
                          <FileText size={24} className="text-green-400" />
                          <div className="text-left">
                            <p className="text-white font-medium">{file.name}</p>
                          </div>
                        </div>
                        <button 
                          type="button" 
                          onClick={removeFile}
                          className="p-1 hover:bg-red-500/20 rounded-full transition-colors"
                        >
                          <X size={20} className="text-red-400" />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <Upload size={48} className="mx-auto text-gray-400" />
                        <div>
                          <p className="text-white font-medium">Upload your CV/Resume</p>
                          <p className="text-gray-400 text-sm mt-1">PDF, DOC, DOCX - Max 5MB</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-gray-300 font-medium">
                    Why do you want to join our sales team? *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    required
                    className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300 placeholder-gray-400 resize-none outline-none"
                    placeholder="Tell us why you're interested in sales and what motivates you..."
                  />
                </div>

                <motion.button
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 10px 30px -10px rgba(34, 197, 94, 0.5)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 px-8 py-5 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
                >
                  <Send size={22} />
                  Submit Application
                </motion.button>

                <p className="text-center text-gray-400 text-sm">
                  We review applications daily and will contact you within 24 hours
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}