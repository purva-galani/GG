"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white pt-24 pb-12 px-6 relative">
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")',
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Contact Us
          </h1>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed">
            Have questions about our services or partnerships? We're here to help. 
            Get in touch with our team.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Contact Information - Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1 space-y-6"
          >
            {/* Info Card */}
            <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-700/50">
              <h3 className="text-2xl font-bold mb-8 text-blue-400">Get In Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-500/20 p-3 rounded-xl border border-blue-500/30">
                    <Mail size={24} className="text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white/90 text-lg">Email</h4>
                    <p className="text-gray-300">info@gggalanigroup.com</p>
                    <p className="text-gray-400 text-sm">For general inquiries</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-500/20 p-3 rounded-xl border border-green-500/30">
                    <Phone size={24} className="text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white/90 text-lg">Phone</h4>
                    <p className="text-gray-300">+1 (555) 123-4567</p>
                    <p className="text-gray-400 text-sm">Mon-Fri, 9AM-6PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-purple-500/20 p-3 rounded-xl border border-purple-500/30">
                    <MapPin size={24} className="text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white/90 text-lg">Office Location</h4>
                    <p className="text-gray-300 text-sm">
                      2nd Floor, East, Link Marketing Ltd<br />
                      Automotive House, Grays Pl<br />
                      Slough SL2 5AF
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recruitment CTA */}
            <div className="bg-gradient-to-br from-green-600 to-blue-700 p-6 rounded-2xl shadow-lg border border-green-500/30">
              <h4 className="text-xl font-semibold mb-3 text-white">Looking to Join Our Team?</h4>
              <p className="text-white/80 text-sm mb-4">
                We're actively hiring sales professionals and providing complete training.
              </p>
              <Link href="/apply">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-white text-green-700 hover:bg-gray-100 px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Apply Now
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
            </div>

            {/* Google Maps Location */}
            <div className="bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-700/50">
              <h4 className="text-xl font-semibold mb-4 text-blue-400">Find Our Office</h4>
              <div className="aspect-video rounded-xl overflow-hidden border border-gray-600/50">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.198215028926!2d-0.5953887234429687!3d51.52837137181784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876617c56fbd1c7%3A0x9c6d34e38b2b8f8f!2sAutomotive%20House%2C%20Grays%20Pl%2C%20Slough%20SL2%205AF%2C%20UK!5e0!3m2!1sen!2s!4v1698765432107!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg"
                  title="Office Location"
                />
              </div>
            </div>
          </motion.div>

          {/* Contact Form - Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-700/50 h-full">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Send Us a Message
                </h2>
                <p className="text-gray-300">
                  Have questions about our services? Fill out the form below.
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
                      className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-400 outline-none"
                      placeholder="Your Name"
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
                      className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-400 outline-none"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-gray-300 font-medium">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-400 outline-none"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-gray-300 font-medium">Subject *</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-400 outline-none"
                      placeholder="What is this regarding?"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-gray-300 font-medium">Your Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    required
                    className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-400 resize-none outline-none"
                    placeholder="How can we help you?"
                  />
                </div>

                <motion.button
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 10px 30px -10px rgba(59, 130, 246, 0.5)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-8 py-5 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
                >
                  <Send size={22} />
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}


// "use client";

// import { motion } from "framer-motion";
// import { useState, useRef } from "react";
// import { Send, Mail, Phone, MapPin, Upload, FileText, X } from "lucide-react";

// export default function ContactPage() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     message: ''
//   });
//   const [file, setFile] = useState<File | null>(null);
//   const [isDragging, setIsDragging] = useState(false);
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // Handle form submission here
//     console.log('Message sent:', { ...formData, file });
//     alert('Thank you for your message! We will get back to you soon.');
//     // Reset form
//     setFormData({ name: '', email: '', phone: '', message: '' });
//     setFile(null);
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const selectedFile = e.target.files?.[0];
//     if (selectedFile) {
//       // Validate file type and size
//       const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
//       const maxSize = 5 * 1024 * 1024; // 5MB

//       if (!validTypes.includes(selectedFile.type)) {
//         alert('Please upload a PDF or Word document (DOC/DOCX)');
//         return;
//       }

//       if (selectedFile.size > maxSize) {
//         alert('File size must be less than 5MB');
//         return;
//       }

//       setFile(selectedFile);
//     }
//   };

//   const handleDragOver = (e: React.DragEvent) => {
//     e.preventDefault();
//     setIsDragging(true);
//   };

//   const handleDragLeave = (e: React.DragEvent) => {
//     e.preventDefault();
//     setIsDragging(false);
//   };

//   const handleDrop = (e: React.DragEvent) => {
//     e.preventDefault();
//     setIsDragging(false);
    
//     const droppedFile = e.dataTransfer.files[0];
//     if (droppedFile) {
//       const input = fileInputRef.current;
//       if (input) {
//         const dataTransfer = new DataTransfer();
//         dataTransfer.items.add(droppedFile);
//         input.files = dataTransfer.files;
//         handleFileChange({ target: input } as any);
//       }
//     }
//   };

//   const removeFile = () => {
//     setFile(null);
//     if (fileInputRef.current) {
//       fileInputRef.current.value = '';
//     }
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   return (
//     <main className="min-h-screen bg-gray-900 text-white pt-24 pb-12 px-6 relative">
//       {/* Background Image */}
//       <div 
//         className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed z-0"
//         style={{
//           backgroundImage: 'url("https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")',
//         }}
//       >
//         {/* Overlay */}
//         <div className="absolute inset-0 bg-black/70 z-0"></div>
//       </div>

//       <div className="max-w-7xl mx-auto relative z-10">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-12"
//         >
//           <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
//             Contact Us
//           </h1>
//           <p className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed">
//             Have questions or ready to join our team? We're here to help. 
//             Reach out to us and let's start the conversation.
//           </p>
//         </motion.div>

//         <div className="grid lg:grid-cols-3 gap-8 items-start">
//           {/* Contact Information - Left Side */}
//           <motion.div
//             initial={{ opacity: 0, x: -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             className="lg:col-span-1 space-y-6"
//           >
//             {/* Info Card */}
//             <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-700/50">
//               <h3 className="text-2xl font-bold mb-8 text-blue-400">Get In Touch</h3>
              
//               <div className="space-y-6">
//                 <div className="flex items-start gap-4">
//                   <div className="bg-blue-500/20 p-3 rounded-xl border border-blue-500/30">
//                     <Mail size={24} className="text-blue-400" />
//                   </div>
//                   <div>
//                     <h4 className="font-semibold text-white/90 text-lg">Email</h4>
//                     <p className="text-gray-300">recruitment@gggalanigroup.com</p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4">
//                   <div className="bg-green-500/20 p-3 rounded-xl border border-green-500/30">
//                     <Phone size={24} className="text-green-400" />
//                   </div>
//                   <div>
//                     <h4 className="font-semibold text-white/90 text-lg">Phone</h4>
//                     <p className="text-gray-300">+1 (555) 123-4567</p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4">
//                   <div className="bg-purple-500/20 p-3 rounded-xl border border-purple-500/30">
//                     <MapPin size={24} className="text-purple-400" />
//                   </div>
//                   <div>
//                     <h4 className="font-semibold text-white/90 text-lg">Office Location</h4>
//                     <p className="text-gray-300 text-sm">
//                       2nd Floor, East, Link Marketing Ltd<br />
//                       Automotive House, Grays Pl<br />
//                       Slough SL2 5AF
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Google Maps Location */}
//             <div className="bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-700/50">
//               <h4 className="text-xl font-semibold mb-4 text-blue-400">Find Our Office</h4>
//               <div className="aspect-video rounded-xl overflow-hidden border border-gray-600/50">
//                 <iframe
//                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.198215028926!2d-0.5953887234429687!3d51.52837137181784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876617c56fbd1c7%3A0x9c6d34e38b2b8f8f!2sAutomotive%20House%2C%20Grays%20Pl%2C%20Slough%20SL2%205AF%2C%20UK!5e0!3m2!1sen!2s!4v1698765432107!5m2!1sen!2s"
//                   width="100%"
//                   height="100%"
//                   style={{ border: 0 }}
//                   allowFullScreen
//                   loading="lazy"
//                   referrerPolicy="no-referrer-when-downgrade"
//                   className="rounded-lg"
//                   title="Office Location - 2nd Floor, East, Link Marketing Ltd, Automotive House, Grays Pl, Slough SL2 5AF"
//                 ></iframe>
//               </div>
//               <p className="text-gray-300 text-sm mt-3 text-center">
//                 Visit us at our Slough headquarters
//               </p>
//             </div>
//           </motion.div>

//           {/* Contact Form - Right Side */}
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6, delay: 0.4 }}
//             className="lg:col-span-2"
//           >
//             <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-700/50 h-full">
//               <div className="text-center mb-8">
//                 <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
//                   Send Us a Message
//                 </h2>
//                 <p className="text-gray-300">
//                   Fill out the form below and we'll get back to you within 24 hours
//                 </p>
//               </div>
              
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div className="grid md:grid-cols-2 gap-6">
//                   <div className="space-y-2">
//                     <label className="block text-gray-300 font-medium">Full Name *</label>
//                     <input
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       required
//                       className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-400 outline-none"
//                       placeholder="Your Name"
//                     />
//                   </div>

//                   <div className="space-y-2">
//                     <label className="block text-gray-300 font-medium">Email Address *</label>
//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       required
//                       className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-400 outline-none"
//                       placeholder="Your Email"
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <label className="block text-gray-300 font-medium">Phone Number *</label>
//                   <input
//                     type="tel"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     required
//                     className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-400 outline-none"
//                     placeholder="Your Phone Number"
//                   />
//                 </div>

//                 {/* File Upload Section */}
//                 <div className="space-y-2">
//                   <label className="block text-gray-300 font-medium">
//                     Upload CV/Resume (Optional)
//                   </label>
                  
//                   <div
//                     className={`border-2 border-dashed rounded-xl p-6 text-center transition-all duration-300 cursor-pointer ${
//                       isDragging
//                         ? 'border-blue-500 bg-blue-500/10'
//                         : 'border-gray-600 hover:border-blue-400 hover:bg-gray-700/30'
//                     }`}
//                     onDragOver={handleDragOver}
//                     onDragLeave={handleDragLeave}
//                     onDrop={handleDrop}
//                     onClick={() => fileInputRef.current?.click()}
//                   >
//                     <input
//                       type="file"
//                       ref={fileInputRef}
//                       onChange={handleFileChange}
//                       accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
//                       className="hidden"
//                     />
                    
//                     {file ? (
//                       <div className="flex items-center justify-between bg-gray-700/50 p-4 rounded-lg border border-gray-600">
//                         <div className="flex items-center gap-3">
//                           <FileText size={24} className="text-blue-400" />
//                           <div className="text-left">
//                             <p className="text-white font-medium">{file.name}</p>
//                             <p className="text-gray-400 text-sm">{formatFileSize(file.size)}</p>
//                           </div>
//                         </div>
//                         <button
//                           type="button"
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             removeFile();
//                           }}
//                           className="p-1 hover:bg-red-500/20 rounded-full transition-colors"
//                         >
//                           <X size={20} className="text-red-400" />
//                         </button>
//                       </div>
//                     ) : (
//                       <div className="space-y-3">
//                         <Upload size={48} className="mx-auto text-gray-400" />
//                         <div>
//                           <p className="text-white font-medium">
//                             Drop your CV here or click to browse
//                           </p>
//                           <p className="text-gray-400 text-sm mt-1">
//                             Supports PDF, DOC, DOCX (Max 5MB)
//                           </p>
//                         </div>
//                         <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 max-w-xs mx-auto">
//                           <p className="text-blue-300 text-sm">
//                             💡 Tip: Include "Application" in your message for faster processing
//                           </p>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <label className="block text-gray-300 font-medium">Your Message *</label>
//                   <textarea
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     rows={5}
//                     required
//                     className="w-full p-4 rounded-xl bg-gray-700/50 border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-400 resize-none outline-none"
//                     placeholder="Tell us about your interest in joining our team or any questions you may have..."
//                   />
//                 </div>

//                 <motion.button
//                   whileHover={{ 
//                     scale: 1.02,
//                     boxShadow: "0 10px 30px -10px rgba(59, 130, 246, 0.5)"
//                   }}
//                   whileTap={{ scale: 0.98 }}
//                   type="submit"
//                   className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-8 py-5 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
//                 >
//                   <Send size={22} />
//                   Send Message
//                 </motion.button>
//               </form>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </main>
//   );
// }