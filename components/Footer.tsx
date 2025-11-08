import Link from "next/link";
import { Users, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white leading-tight">GALANI GROUP</span>
              </div>
            </Link>
            <p className="text-gray-400 mb-4 max-w-md leading-relaxed">
              Premier brand ambassador recruitment agency connecting talented individuals 
              with world-class brands across the UK. Building careers since 2015.
            </p>
            <div className="flex items-center space-x-2 text-gray-400 mb-3">
              <MapPin className="h-4 w-4" />
              <span>2nd Floor, East, Link Marketing Ltd, Automotive House, Grays Pl, Slough SL2 5AF</span>
            </div>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2 text-gray-400">
                <Phone className="h-4 w-4" />
                <span>+44 20 7946 0958</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Mail className="h-4 w-4" />
                <span>careers@gggalanigroup.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-400 hover:text-purple-400 transition duration-300">Home</Link></li>
              <li><Link href="/sales-programme" className="text-gray-400 hover:text-purple-400 transition duration-300">Sales Programme</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-purple-400 transition duration-300">About Us</Link></li>
              <li><Link href="/careers" className="text-gray-400 hover:text-purple-400 transition duration-300">Careers</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-purple-400 transition duration-300">Contact</Link></li>
            </ul>
          </div>

          {/* Careers & Social */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Connect With Us</h3>
            <div className="space-y-3">
              <div className="flex space-x-4">
                <Link href="#" className="text-gray-400 hover:text-purple-400 transition duration-300">
                  <Facebook className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-purple-400 transition duration-300">
                  <Twitter className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-purple-400 transition duration-300">
                  <Linkedin className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-purple-400 transition duration-300">
                  <Instagram className="h-5 w-5" />
                </Link>
              </div>
              <div className="pt-4">
                <h4 className="text-white font-semibold mb-2">Career Opportunities</h4>
                <ul className="space-y-1 text-gray-400 text-sm">
                  <li>• Brand Ambassador</li>
                  <li>• Team Leader</li>
                  <li>• Field Manager</li>
                  <li>• Marketing Coordinator</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} GG GALANI GROUP. All rights reserved. Company No: 12345678
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="text-gray-400 hover:text-purple-400 text-sm transition duration-300">Privacy Policy</Link>
            <Link href="#" className="text-gray-400 hover:text-purple-400 text-sm transition duration-300">Terms of Service</Link>
            <Link href="#" className="text-gray-400 hover:text-purple-400 text-sm transition duration-300">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}