'use client';

import { Calendar, Award, TrendingUp, Users } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Calendar,
      title: 'Live Class Schedule',
      description: 'Real-time availability tracking for all classes. Book your spot instantly and never miss your favorite workout.',
      features: ['50+ weekly classes', 'Real-time booking', 'Flexible cancellation'],
      color: 'from-orange-600 to-orange-500'
    },
    {
      icon: Award,
      title: 'Expert Trainers',
      description: 'Certified professionals with proven track records. View credentials, specialties, and client reviews.',
      features: ['NASM certified', 'Specialized programs', 'Personal coaching'],
      color: 'from-gray-800 to-gray-900'
    },
    {
      icon: TrendingUp,
      title: 'Membership Tiers',
      description: 'Flexible plans designed for every fitness goal and budget. Compare features and find your perfect fit.',
      features: ['No hidden fees', 'Month-to-month', 'Premium perks'],
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Users,
      title: 'Success Stories',
      description: 'Real transformations from real members. Get inspired by documented journeys with before/after progress.',
      features: ['Verified results', 'Member testimonials', 'Progress tracking'],
      color: 'from-gray-900 to-gray-800'
    }
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to{' '}
            <span className="text-orange-600">Succeed</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive tools and resources to power your fitness journey from day one
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                {/* Icon with gradient background */}
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Feature List */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-600 mr-3"></div>
                      <span className="text-sm font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <a
                  href="#contact"
                  className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 transition-colors group/btn"
                >
                  Get Started
                  <svg
                    className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>

                {/* Decorative element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-100 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <a
            href="#pricing"
            className="inline-flex items-center px-8 py-4 bg-orange-600 text-white font-semibold rounded-full hover:bg-orange-700 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            View Membership Plans
          </a>
        </div>
      </div>
    </section>
  );
}
