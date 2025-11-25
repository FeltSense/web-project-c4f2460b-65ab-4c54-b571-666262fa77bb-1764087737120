'use client';

import { Check, Zap, Target, TrendingUp } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-600/10 border border-orange-600/20 rounded-full px-6 py-2 mb-6">
            <Zap className="w-4 h-4 text-orange-500" />
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-wide">
              Limited Time Offer
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Pre-Order <span className="text-orange-500">Special</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Be among the first to transform your fitness journey. Lock in exclusive pre-order pricing today.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-lg mx-auto">
          <div className="relative">
            {/* Popular Badge */}
            <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-10">
              <div className="bg-gradient-to-r from-orange-600 to-orange-500 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg">
                🔥 BEST VALUE
              </div>
            </div>

            {/* Main Card */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-orange-600 rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-300">
              {/* Price */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="text-gray-500 line-through text-2xl">$99</span>
                  <span className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    SAVE 71%
                  </span>
                </div>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-6xl font-bold text-white">$29</span>
                  <span className="text-gray-400 text-lg">one-time</span>
                </div>
                <p className="text-orange-500 font-semibold mt-3 text-lg">
                  Pre-Order Price
                </p>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {[
                  { icon: Target, text: 'Complete Fitness Program Access' },
                  { icon: TrendingUp, text: 'Personalized Workout Plans' },
                  { icon: Check, text: 'Nutrition & Meal Guides' },
                  { icon: Check, text: 'Progress Tracking Tools' },
                  { icon: Check, text: 'Expert Video Tutorials' },
                  { icon: Check, text: 'Community Support Access' },
                  { icon: Check, text: 'Lifetime Updates Included' },
                  { icon: Zap, text: 'Early Access to New Features' }
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 text-gray-300">
                    <div className="flex-shrink-0 w-6 h-6 bg-orange-600/20 rounded-full flex items-center justify-center">
                      <feature.icon className="w-4 h-4 text-orange-500" />
                    </div>
                    <span className="text-base">{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* Stripe Button */}
              <button
                onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
                className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-lg text-lg"
              >
                Pre-Order Now - $29
              </button>

              {/* Trust Badges */}
              <div className="mt-6 flex items-center justify-center gap-6 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>Secure Payment</span>
                </div>
                <div className="flex items-center gap-1">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>Instant Access</span>
                </div>
                <div className="flex items-center gap-1">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>30-Day Guarantee</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Note */}
          <div className="text-center mt-8 text-gray-400 text-sm">
            <p>✨ Limited spots available at this price</p>
            <p className="mt-2">Price increases to $99 after pre-order period ends</p>
          </div>
        </div>

        {/* FAQ Quick Points */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Instant Access',
                description: 'Start your journey immediately after purchase'
              },
              {
                title: 'No Subscriptions',
                description: 'One-time payment, lifetime access to all content'
              },
              {
                title: 'Money-Back Guarantee',
                description: '30-day full refund if not completely satisfied'
              }
            ].map((item, index) => (
              <div key={index} className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 text-center hover:border-orange-600/50 transition-colors duration-300">
                <h3 className="text-white font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
