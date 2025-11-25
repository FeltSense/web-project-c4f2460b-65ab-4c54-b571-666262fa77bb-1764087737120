'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'Marcus Rodriguez',
      role: 'Marathon Runner',
      image: 'https://i.pravatar.cc/150?img=12',
      quote: 'Lost 35 pounds and ran my first marathon in 6 months. The personalized training plan changed my life completely.',
      rating: 5,
      result: '-35 lbs'
    },
    {
      name: 'Sarah Chen',
      role: 'Busy Professional',
      image: 'https://i.pravatar.cc/150?img=45',
      quote: 'Finally found a program that fits my crazy schedule. Down 3 dress sizes and feeling stronger than ever!',
      rating: 5,
      result: '3 sizes down'
    },
    {
      name: 'David Thompson',
      role: 'Former Athlete',
      image: 'https://i.pravatar.cc/150?img=33',
      quote: 'Got back in shape after years of inactivity. The coaching kept me accountable and the results speak for themselves.',
      rating: 5,
      result: '+40% strength'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Dynamic background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Real Results, Real People
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Join thousands who transformed their lives with our proven system
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`bg-gray-800 rounded-2xl p-8 cursor-pointer transition-all duration-300 border-2 ${
                activeIndex === index
                  ? 'border-orange-600 shadow-lg shadow-orange-600/20 scale-105'
                  : 'border-gray-700 hover:border-orange-500/50'
              }`}
            >
              {/* Result Badge */}
              <div className="inline-block bg-orange-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-6">
                {testimonial.result}
              </div>

              {/* Quote */}
              <p className="text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>

              {/* Rating Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 fill-orange-500"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-orange-600">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="#contact"
            className="inline-block bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-500 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-600/30"
          >
            Start Your Transformation
          </a>
        </div>
      </div>
    </section>
  );
}
