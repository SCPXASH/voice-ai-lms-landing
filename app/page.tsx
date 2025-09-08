// app/page.tsx
'use client';

import React from 'react';

// TODO: Ensure the Button component exists at this path or update the path if needed.
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Book, Mic, Bot, Layers } from 'lucide-react';

/*
  Landing Page (Home)
  - Starts at the first line ('use client')
  - Ends at the final closing brace of the default export
*/

export default function Page() {
  return (
    <div className="min-h-screen bg-[#FFFFF0] text-gray-900">
      {/* ================= HERO SECTION ================= */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-24">
        {/* Animated gradient heading */}
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-pink-500 via-blue-500 to-yellow-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Voice & AI-Based Learning Management Platform
        </motion.h1>

        {/* Subheading */}
        <p className="mt-6 max-w-3xl text-lg text-gray-700">
          Transform passive learning into active conversations with voice-enabled AI tutors.
        </p>

        {/* Call-to-action buttons */}
        <div className="mt-8 flex gap-4">
          <Button className="rounded-2xl px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white shadow-lg">
            Get Started
          </Button>

          <Button
            variant="outline"
            className="rounded-2xl px-6 py-3 border-2 border-blue-500 text-blue-600 hover:bg-blue-50"
          >
            Learn More
          </Button>
        </div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Key Features</h2>

        {/* Features grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: <Mic className="w-10 h-10 text-pink-500" />,
              title: 'Voice AI Tutors',
              desc: 'Learn by talking to AI tutors specialized in various subjects.',
            },
            {
              icon: <Bot className="w-10 h-10 text-blue-500" />,
              title: 'Custom AI Creation',
              desc: 'Design your own AI tutor with unique teaching styles.',
            },
            {
              icon: <Book className="w-10 h-10 text-yellow-500" />,
              title: 'Progress Tracking',
              desc: 'Review session history and reinforce your learning journey.',
            },
            {
              icon: <Layers className="w-10 h-10 text-pink-400" />,
              title: 'Tiered Subscriptions',
              desc: 'Access free or premium features tailored to your needs.',
            },
          ].map((feature, idx) => (
            <Card key={idx} className="rounded-2xl shadow-lg border-0 bg-white">
              <CardContent className="p-6 flex flex-col items-center text-center">
                {feature.icon}
                <h3 className="mt-4 font-semibold text-lg">{feature.title}</h3>
                <p className="mt-2 text-gray-600 text-sm">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="bg-gradient-to-r from-pink-100 via-blue-100 to-yellow-100 py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Ready to Transform Your Learning Experience?</h2>

        <p className="text-gray-700 max-w-2xl mx-auto mb-8">
          Sign up today and start engaging in real conversations with AI tutors.
        </p>

        <Button className="rounded-2xl px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white shadow-xl">
          Get Started for Free
        </Button>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-10 text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} Voice & AI LMS. All rights reserved.
      </footer>
    </div>
  );
}
