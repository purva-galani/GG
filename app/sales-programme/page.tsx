"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  Target, 
  Users, 
  TrendingUp, 
  Award, 
  Clock, 
  CheckCircle, 
  Play,
  Star,
  ArrowRight,
  Calendar,
  MapPin,
  DollarSign,
  BookOpen
} from "lucide-react";

export default function SalesProgramme() {
  const [activeTab, setActiveTab] = useState("overview");

  const features = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Targeted Approach",
      description: "Precision-focused sales strategies tailored to your unique market position"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Revenue Growth",
      description: "Proven methods to accelerate your sales and increase profitability"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Team Development",
      description: "Comprehensive training to build high-performing sales teams"
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Certification",
      description: "Industry-recognized certification upon programme completion"
    }
  ];

  const programmeModules = [
    {
      title: "Foundation & Strategy",
      duration: "2 Weeks",
      topics: [
        "Sales Fundamentals & Psychology",
        "Market Analysis & Positioning",
        "Goal Setting & KPI Development",
        "Sales Process Optimization"
      ]
    },
    {
      title: "Execution & Techniques",
      duration: "3 Weeks",
      topics: [
        "Advanced Prospecting Methods",
        "Consultative Selling Approach",
        "Objection Handling Mastery",
        "Closing Techniques & Strategies"
      ]
    },
    {
      title: "Growth & Leadership",
      duration: "2 Weeks",
      topics: [
        "Team Leadership Development",
        "Sales Management Systems",
        "Performance Analytics",
        "Sustainable Growth Planning"
      ]
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Sales Director",
      company: "Tech Innovations Ltd",
      content: "The sales programme transformed our team's performance. We saw a 45% increase in conversions within the first month!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Entrepreneur",
      company: "StartUp Ventures",
      content: "The practical approach and real-world applications made all the difference. Highly recommended for any business.",
      rating: 5
    },
    {
      name: "Emily Roberts",
      role: "Marketing Manager",
      company: "Global Brands Inc",
      content: "Outstanding programme that delivered measurable results. Our sales team is more confident and effective than ever.",
      rating: 5
    }
  ];

  const faqs = [
    {
      question: "How long is the sales programme?",
      answer: "The complete programme runs for 7 weeks, with flexible scheduling options available for working professionals."
    },
    {
      question: "What is the cost of the programme?",
      answer: "We offer tiered pricing based on team size and customization needs. Contact us for a personalized quote."
    },
    {
      question: "Is there any certification provided?",
      answer: "Yes, participants receive industry-recognized certification upon successful completion of the programme."
    },
    {
      question: "Do you offer ongoing support?",
      answer: "Absolutely! We provide 3 months of post-programme support and quarterly check-ins to ensure sustained success."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
                <span className="w-2 h-2 bg-purple-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-purple-400 text-sm font-medium">Sales Excellence Programme</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Transform Your
                <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent"> Sales Performance</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Master the art of sales with our comprehensive 7-week programme. 
                Learn proven strategies, build high-performing teams, and drive 
                sustainable revenue growth for your business.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
                  Enroll Now
                </button>
                <button className="border border-gray-600 hover:border-purple-500 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center justify-center">
                  <Play className="h-5 w-5 mr-2" />
                  Watch Demo
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-2xl p-8 border border-gray-800">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-gray-800/50 rounded-xl p-6 text-center">
                    <Users className="h-8 w-8 text-purple-400 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">500+</div>
                    <div className="text-gray-400 text-sm">Graduates</div>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-6 text-center">
                    <TrendingUp className="h-8 w-8 text-blue-400 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">85%</div>
                    <div className="text-gray-400 text-sm">Success Rate</div>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-6 text-center">
                    <Award className="h-8 w-8 text-green-400 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">92%</div>
                    <div className="text-gray-400 text-sm">Satisfaction</div>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-6 text-center">
                    <DollarSign className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">3x</div>
                    <div className="text-gray-400 text-sm">ROI Average</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Our <span className="text-purple-400">Sales Programme</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Comprehensive training designed to elevate your sales team's performance 
              and drive measurable business growth.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-800/30 rounded-xl p-6 border border-gray-700 hover:border-purple-500/30 transition-all duration-300">
                <div className="text-purple-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programme Structure */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Programme <span className="text-blue-400">Structure</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A comprehensive 7-week journey designed to transform your sales capabilities
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {programmeModules.map((module, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-white">{module.title}</h3>
                  <div className="flex items-center text-blue-400 text-sm font-medium">
                    <Clock className="h-4 w-4 mr-1" />
                    {module.duration}
                  </div>
                </div>
                
                <ul className="space-y-4">
                  {module.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{topic}</span>
                    </li>
                  ))}
                </ul>
                
                <button className="w-full mt-8 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition-colors duration-300">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Success <span className="text-purple-400">Stories</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Hear from our graduates who transformed their careers and businesses
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-800/30 rounded-2xl p-8 border border-gray-700">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                <div className="border-t border-gray-700 pt-6">
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-purple-400 text-sm">{testimonial.role}</div>
                  <div className="text-gray-400 text-sm">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Sales Journey</span>?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Join hundreds of successful professionals who have elevated their careers with our proven sales programme.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 flex items-center">
              Start Your Application
              <ArrowRight className="h-5 w-5 ml-2" />
            </button>
            <button className="border border-gray-600 hover:border-purple-500 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300">
              Download Brochure
            </button>
          </div>
          
          <div className="mt-8 text-gray-500 text-sm">
            Next cohort starts: <span className="text-purple-400 font-semibold">January 15, 2024</span>
          </div>
        </div>
      </section>
    </div>
  );
}