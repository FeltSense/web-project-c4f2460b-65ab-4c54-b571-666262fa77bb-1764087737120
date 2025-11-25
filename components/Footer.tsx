'use client';

import { Dumbbell, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube, ChevronRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-white mb-2">
                Ready to Transform Your Life?
              </h3>
              <p className="text-orange-100 text-lg">
                Join FitForce today and start your fitness journey with us
              </p>
            </div>
            <a
              href="#contact"
              className="bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-all duration-300 hover:scale-105 hover:shadow-xl whitespace-nowrap"
            >
              Start Free Trial
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-orange-600 p-2 rounded-lg">
                <Dumbbell className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">FitForce</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Empowering you to unleash your full potential. Premium fitness facilities, expert trainers, and a community that pushes you forward.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Facebook, label: 'Facebook' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Youtube, label: 'Youtube' }
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="bg-gray-800 p-3 rounded-lg hover:bg-orange-600 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-orange-600/20"
                >
                  <social.icon className="w-5 h-5 text-gray-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <ChevronRight className="w-5 h-5 text-orange-600" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '#about' },
                { label: 'Our Services', href: '#services' },
                { label: 'Pricing Plans', href: '#pricing' },
                { label: 'Testimonials', href: '#testimonials' },
                { label: 'Contact Us', href: '#contact' }
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-orange-500 group-hover:w-6 transition-all duration-300"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <ChevronRight className="w-5 h-5 text-orange-600" />
              Our Services
            </h4>
            <ul className="space-y-3">
              {[
                'Personal Training',
                'Group Classes',
                'Nutrition Coaching',
                'Strength Training',
                'Cardio Programs'
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-orange-500 group-hover:w-6 transition-all duration-300"></span>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <ChevronRight className="w-5 h-5 text-orange-600" />
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-orange-600 transition-colors duration-300">
                  <MapPin className="w-5 h-5 text-orange-500 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-gray-400 leading-relaxed">
                    123 Fitness Street<br />
                    Los Angeles, CA 90001
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-orange-600 transition-colors duration-300">
                  <Phone className="w-5 h-5 text-orange-500 group-hover:text-white" />
                </div>
                <div>
                  <a href="tel:+15551234567" className="text-gray-400 hover:text-orange-500 transition-colors duration-300">
                    +1 (555) 123-4567
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-orange-600 transition-colors duration-300">
                  <Mail className="w-5 h-5 text-orange-500 group-hover:text-white" />
                </div>
                <div>
                  <a href="mailto:info@fitforce.com" className="text-gray-400 hover:text-orange-500 transition-colors duration-300">
                    info@fitforce.com
                  </a>
                </div>
              </li>
            </ul>

            {/* Opening Hours */}
            <div className="mt-6 bg-gray-800 p-4 rounded-lg border border-gray-700">
              <p className="text-white font-semibold mb-2">Opening Hours</p>
              <p className="text-gray-400 text-sm">Mon - Fri: 5:00 AM - 11:00 PM</p>
              <p className="text-gray-400 text-sm">Sat - Sun: 7:00 AM - 9:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} FitForce Gym. All rights reserved. Built for champions.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <a href="#" className="text-gray-400 hover:text-orange-500 text-sm transition-colors duration-300">
                Privacy Policy
              </a>
              <span className="text-gray-700">•</span>
              <a href="#" className="text-gray-400 hover:text-orange-500 text-sm transition-colors duration-300">
                Terms of Service
              </a>
              <span className="text-gray-700">•</span>
              <a href="#" className="text-gray-400 hover:text-orange-500 text-sm transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Motivational Strip */}
      <div className="bg-gray-950 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-orange-500 font-semibold text-sm tracking-wider">
            💪 NO EXCUSES • ONLY RESULTS • TRAIN HARD • STAY STRONG 💪
          </p>
        </div>
      </div>
    </footer>
  );
}
