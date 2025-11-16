'use client';

import React, { useState, useEffect } from 'react';
import { MessageCircle, Calendar, CheckSquare, List, Clock, Sparkles, Zap, Globe, Mic, ChevronRight, Menu, X, Star, Users, Shield } from 'lucide-react';

const MemoraeRedesign = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Smart Reminders",
      description: "Never miss important tasks. Set one-time or recurring reminders with natural language.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Calendar Sync",
      description: "Seamlessly integrate with Google Calendar. Manage events without leaving WhatsApp.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <List className="w-6 h-6" />,
      title: "Intelligent Lists",
      description: "Create, organize, and manage lists effortlessly. Shopping, tasks, ideas - all in one place.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Mic className="w-6 h-6" />,
      title: "Voice & Media",
      description: "Send voice notes or images to create tasks. No typing required - just speak or snap.",
      color: "from-orange-500 to-red-500"
    }
  ];

  const benefits = [
    { icon: <Zap />, title: "Save 3+ Hours Weekly", text: "Automate your task management" },
    { icon: <Globe />, title: "100+ Languages", text: "Speak in your native language" },
    { icon: <Shield />, title: "Secure & Private", text: "Your data is encrypted and safe" },
    { icon: <Users />, title: "Team Friendly", text: "Share reminders with others" }
  ];

  const testimonials = [
    {
      name: "Sarah Martinez",
      role: "Busy Mom of 5",
      text: "Memorae keeps my family organized. From kids' activities to work meetings, it's all synced perfectly!",
      rating: 5
    },
    {
      name: "David Chen",
      role: "Product Manager",
      text: "Game changer for productivity. I manage everything without switching apps. Just WhatsApp!",
      rating: 5
    },
    {
      name: "Priya Sharma",
      role: "Entrepreneur",
      text: "The voice note feature is incredible. I can create tasks while driving. Truly hands-free!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse" />
        <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl top-1/2 -right-48 animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute w-96 h-96 bg-pink-500/20 rounded-full blur-3xl -bottom-48 left-1/2 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-gray-900/95 backdrop-blur-lg shadow-lg' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Memorae
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="hover:text-purple-400 transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-purple-400 transition-colors">How It Works</a>
              <a href="#testimonials" className="hover:text-purple-400 transition-colors">Testimonials</a>
              <a href="#pricing" className="hover:text-purple-400 transition-colors">Pricing</a>
              <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105">
                Get Started Free
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-900/98 backdrop-blur-lg border-t border-gray-800">
            <div className="px-4 py-6 space-y-4">
              <a href="#features" className="block hover:text-purple-400 transition-colors" onClick={() => setIsMenuOpen(false)}>Features</a>
              <a href="#how-it-works" className="block hover:text-purple-400 transition-colors" onClick={() => setIsMenuOpen(false)}>How It Works</a>
              <a href="#testimonials" className="block hover:text-purple-400 transition-colors" onClick={() => setIsMenuOpen(false)}>Testimonials</a>
              <a href="#pricing" className="block hover:text-purple-400 transition-colors" onClick={() => setIsMenuOpen(false)}>Pricing</a>
              <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-full font-semibold">
                Get Started Free
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 relative z-10">
              <div className="inline-block">
                <span className="bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm font-semibold border border-purple-500/30">
                  🚀 AI-Powered Assistant Inside WhatsApp
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Your Brain's
                <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                  Best Friend
                </span>
              </h1>
              
              <p className="text-xl text-gray-300 leading-relaxed">
                Never forget anything again. Memorae is your AI personal assistant that lives in WhatsApp, 
                managing reminders, tasks, and calendars through simple messages.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105 flex items-center justify-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Start on WhatsApp
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button className="bg-white/10 backdrop-blur-sm px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 transition-all border border-white/20">
                  Watch Demo
                </button>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-gray-900" />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <p className="text-sm text-gray-400">Loved by 50,000+ users</p>
                </div>
              </div>
            </div>

            {/* Hero Animation */}
            <div className="relative">
              <div className="relative z-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 border border-gray-700 shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <div className="space-y-4">
                  <div className="bg-purple-500/20 rounded-2xl rounded-tl-none p-4 border border-purple-500/30">
                    <p className="text-sm">Remind me to call mom tomorrow at 6 PM</p>
                  </div>
                  <div className="bg-pink-500/20 rounded-2xl rounded-tr-none p-4 ml-auto max-w-xs border border-pink-500/30">
                    <p className="text-sm">✓ Got it! I'll remind you tomorrow at 6:00 PM to call mom.</p>
                  </div>
                  <div className="bg-purple-500/20 rounded-2xl rounded-tl-none p-4 border border-purple-500/30">
                    <p className="text-sm">Add grocery shopping to my list</p>
                  </div>
                  <div className="bg-pink-500/20 rounded-2xl rounded-tr-none p-4 ml-auto max-w-xs border border-pink-500/30">
                    <p className="text-sm">✓ Added to your shopping list!</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl animate-bounce opacity-80" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full animate-pulse opacity-80" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need,
              <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Nothing You Don't
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Powerful features designed to make your life easier, all accessible through simple WhatsApp messages
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-purple-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer ${
                  activeFeature === idx ? 'ring-2 ring-purple-500 shadow-lg shadow-purple-500/50' : ''
                }`}
                onMouseEnter={() => setActiveFeature(idx)}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="text-center space-y-3">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto">
                  {benefit.icon}
                </div>
                <h3 className="font-bold text-lg">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 bg-black/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get Started in
              <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                3 Simple Steps
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Add Memorae", desc: "Save our number to WhatsApp and send your first message" },
              { step: "2", title: "Start Chatting", desc: "Use natural language to create reminders, tasks, and events" },
              { step: "3", title: "Stay Organized", desc: "Memorae handles the rest - you focus on what matters" }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
                {idx < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ChevronRight className="w-8 h-8 text-purple-500" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Loved by Thousands
              <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Around the World
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 space-y-4 hover:border-purple-500/50 transition-all">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 bg-black/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple, Transparent
              <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Pricing
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Free", price: "$0", features: ["Basic reminders", "Up to 10 tasks", "Community support"], highlight: false },
              { name: "Pro", price: "$2.99", features: ["Unlimited reminders", "Calendar sync", "Voice & image support", "Priority support"], highlight: true },
              { name: "Team", price: "$9.99", features: ["Everything in Pro", "Shared reminders", "Team collaboration", "Admin dashboard"], highlight: false }
            ].map((plan, idx) => (
              <div key={idx} className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border ${plan.highlight ? 'border-purple-500 ring-2 ring-purple-500 shadow-2xl shadow-purple-500/50 transform scale-105' : 'border-gray-700'}`}>
                {plan.highlight && (
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold inline-block mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold">{plan.price}</span>
                  <span className="text-gray-400">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckSquare className="w-5 h-5 text-purple-400" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-full font-semibold transition-all ${
                  plan.highlight 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-lg hover:shadow-purple-500/50' 
                    : 'bg-white/10 hover:bg-white/20 border border-white/20'
                }`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-12 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Never Forget Again?
            </h2>
            <p className="text-xl text-white/90">
              Join 50,000+ users who trust Memorae to keep their lives organized
            </p>
            <button className="bg-white text-purple-600 px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105 inline-flex items-center gap-2">
              <MessageCircle className="w-6 h-6" />
              Start Free on WhatsApp
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold">Memorae</span>
              </div>
              <p className="text-gray-400 text-sm">Your AI assistant that never forgets</p>
            </div>
            
            {[
              { title: "Product", links: ["Features", "Pricing", "Security", "Updates"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
              { title: "Support", links: ["Help Center", "Documentation", "API", "Status"] }
            ].map((col, idx) => (
              <div key={idx}>
                <h4 className="font-bold mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link, i) => (
                    <li key={i}>
                      <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2025 Memorae. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">Terms</a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MemoraeRedesign;   