'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Grid, Target, Workflow, Check, ArrowRight, Sparkles, Zap, TrendingUp, Menu, X, Play, Mail, AlertCircle } from 'lucide-react';
import Image from 'next/image';

// Types
interface FeatureCard {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface JobCard {
  company: string;
  role: string;
  verified: boolean;
  matchScore: number;
  logo: React.ReactNode;
}

interface Step {
  number: number;
  title: string;
  description: string;
}

interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
}

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

const JobPilotLanding: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [scanProgress, setScanProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [email, setEmail] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  // Scanning animation
  useEffect(() => {
    const interval = setInterval(() => {
      setScanProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Here you'll add Supabase logic later
      console.log('Email submitted:', email);
      setEmailSubmitted(true);
      setTimeout(() => {
        setShowEmailModal(false);
        setEmailSubmitted(false);
        setEmail('');
      }, 2000);
    }
  };

  const jobCards: JobCard[] = [
    {
      company: 'Vercel',
      role: 'Senior Frontend Engineer',
      verified: true,
      matchScore: 98,
      logo: <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold">▲</div>,
    },
    {
      company: 'Stripe',
      role: 'Product Designer',
      verified: true,
      matchScore: 95,
      logo: <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">$</div>,
    },
    {
      company: 'Linear',
      role: 'Full Stack Engineer',
      verified: true,
      matchScore: 92,
      logo: <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg"></div>,
    },
  ];

  const features: FeatureCard[] = [
    {
      title: 'Multi-Source Aggregation',
      description: 'Unified feed from Greenhouse, Lever, Ashby, and 50+ ATS platforms.',
      icon: <Grid className="w-6 h-6" />,
    },
    {
      title: 'AI-Powered Matching',
      description: 'Machine learning ranks opportunities by fit, not recency.',
      icon: <Target className="w-6 h-6" />,
    },
    {
      title: 'Autonomous Application',
      description: 'Agents pre-fill forms, track status, and optimize timing.',
      icon: <Workflow className="w-6 h-6" />,
    },
  ];

  const steps: Step[] = [
    {
      number: 1,
      title: 'Connect your profile',
      description: 'Import resume, portfolio, and preferences in seconds',
    },
    {
      number: 2,
      title: 'AI agents scan & rank',
      description: 'Real-time analysis of thousands of listings',
    },
    {
      number: 3,
      title: 'Auto-apply with precision',
      description: 'Smart submissions optimized for ATS systems',
    },
  ];

  const testimonials: Testimonial[] = [
    {
      name: 'Sarah Chen',
      role: 'Product Designer',
      company: 'Remote Startup',
      quote: 'Job Pilot cut my search time in half. The AI actually understands what I\'m looking for.',
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Frontend Developer',
      company: 'Tech Company',
      quote: 'No more juggling 10 different job boards. Everything I need in one place.',
    },
    {
      name: 'Emily Park',
      role: 'UX Researcher',
      company: 'Design Studio',
      quote: 'The application tracking alone is worth it. I always know where I stand.',
    },
  ];

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  const pricingTiers: PricingTier[] = [
    {
      name: 'Free Beta',
      price: '₹0',
      period: 'forever',
      description: 'Perfect for getting started with AI job search',
      features: [
        '20+ job applications per week',
        'AI-powered job matching',
        'Email notifications',
        'Basic application tracking',
        'Access to 20+ job platforms',
      ],
      cta: 'Join Waitlist',
    },
    {
      name: 'Pro Pilot',
      price: billingCycle === 'monthly' ? '₹999' : '₹9,999',
      period: billingCycle === 'monthly' ? '/month' : '/year',
      description: 'For serious job seekers ready to land their dream role',
      features: [
        'Everything in Free Beta',
        'Unlimited job applications',
        'Priority AI matching algorithm',
        'Advanced analytics dashboard',
        'Custom application templates',
        'ATS optimization tools',
        'Interview scheduling assistant',
        'Resume & cover letter AI',
        'Priority support',
      ],
      cta: billingCycle === 'yearly' ? 'Save ₹2,989/year' : 'Get Started',
      highlighted: true,
    },
  ];

  const comparisonData = [
    { feature: 'AI-first job matching', jobPilot: true, others: false },
    { feature: 'Application automation', jobPilot: true, others: false },
    { feature: 'Multi-source aggregation', jobPilot: true, others: false },
    { feature: 'Real-time ATS tracking', jobPilot: true, others: false },
    { feature: 'Smart notifications', jobPilot: true, others: false },
  ];

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#0B0E14] text-white relative overflow-hidden">
      {/* Speed lines background */}
      <div className="fixed inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-speed-lines animate-speed-lines"></div>
      </div>

      {/* Geometric grid overlay */}
      <div className="fixed inset-0 bg-geometric-grid opacity-10 pointer-events-none"></div>

      {/* Radial gradient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-cyan-500/10 via-transparent to-transparent blur-3xl pointer-events-none"></div>

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0E14]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Image 
                src="/logo.jpg" 
                alt="Job Pilot Logo" 
                width={40} 
                height={40}
                className="rounded-lg"
              />
              <span className="text-xl font-bold bg-gradient-to-r from-[#22D3EE] to-[#00FF7F] bg-clip-text text-transparent">
                Job Pilot
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-300 hover:text-[#22D3EE] transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-300 hover:text-[#22D3EE] transition-colors">How it Works</a>
              <a href="#pricing" className="text-gray-300 hover:text-[#22D3EE] transition-colors">Pricing</a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowEmailModal(true)}
                className="px-6 py-2 bg-gradient-to-r from-[#22D3EE] to-[#00FF7F] text-black rounded-lg font-semibold"
              >
                Get Started
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pb-4 space-y-4"
            >
              <a href="#features" className="block text-gray-300 hover:text-[#22D3EE] transition-colors">Features</a>
              <a href="#how-it-works" className="block text-gray-300 hover:text-[#22D3EE] transition-colors">How it Works</a>
              <a href="#pricing" className="block text-gray-300 hover:text-[#22D3EE] transition-colors">Pricing</a>
              <button 
                onClick={() => setShowEmailModal(true)}
                className="w-full px-6 py-2 bg-gradient-to-r from-[#22D3EE] to-[#00FF7F] text-black rounded-lg font-semibold"
              >
                Get Started
              </button>
            </motion.div>
          )}
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20 pt-32">
        <div className="max-w-7xl w-full mx-auto">
          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-6 leading-none">
              THE AI THAT
              <br />
              <span className="bg-gradient-to-r from-[#22D3EE] via-[#00FF7F] to-[#22D3EE] bg-clip-text text-transparent animate-gradient-x">
                APPLIES FOR YOU
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto font-light">
              Agentic job search automation — prototype stage, automation in progress.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowEmailModal(true)}
                className="group px-8 py-4 bg-gradient-to-r from-[#22D3EE] to-[#00FF7F] text-black rounded-xl font-bold text-lg shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:shadow-[0_0_40px_rgba(34,211,238,0.6)] transition-all duration-300 relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Request Early Access
                  <Zap className="w-5 h-5" />
                </span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowDemoModal(true)}
                className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-[#22D3EE]/50 transition-all duration-300 flex items-center gap-2"
              >
                <Play className="w-5 h-5" />
                Watch Demo
              </motion.button>
            </div>
          </motion.div>

          {/* AI Agent Status Window */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl mx-auto mb-12"
          >
            <div className="relative p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-[0_0_30px_rgba(34,211,238,0.15)]">
              {/* Scanning indicator */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-3 h-3 bg-[#00FF7F] rounded-full animate-pulse"></div>
                    <div className="absolute inset-0 w-3 h-3 bg-[#00FF7F] rounded-full animate-ping"></div>
                  </div>
                  <span className="text-lg font-semibold text-[#00FF7F]">AI Agent Active</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <TrendingUp className="w-4 h-4 text-[#22D3EE]" />
                  <span>Processing in real-time</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                  <span>Scanning job listings from Greenhouse, Ashby, Lever</span>
                  <span>{scanProgress}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#22D3EE] to-[#00FF7F] rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${scanProgress}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
              </div>

              {/* ATS Platform Logos */}
              <div className="flex items-center justify-center gap-6 pt-4 border-t border-white/5">
                <div className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
                  <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">G</div>
                  <span className="text-sm text-gray-400">Greenhouse</span>
                </div>
                <div className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">A</div>
                  <span className="text-sm text-gray-400">Ashby</span>
                </div>
                <div className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">L</div>
                  <span className="text-sm text-gray-400">Lever</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cascading Job Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto space-y-4"
          >
            {jobCards.map((job, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={cardVariants}
                className="group relative"
              >
                <div className="relative p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-[#22D3EE]/50 transition-all duration-300 shadow-[0_0_20px_rgba(34,211,238,0.1)] hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]">
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#22D3EE]/5 to-[#00FF7F]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      {/* Logo */}
                      <div className="flex-shrink-0">
                        {job.logo}
                      </div>

                      {/* Job info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-white mb-1">{job.company}</h3>
                        <p className="text-sm text-gray-400">{job.role}</p>
                      </div>

                      {/* Match score */}
                      <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                        <div className="w-2 h-2 bg-[#00FF7F] rounded-full"></div>
                        <span className="text-sm font-semibold text-[#00FF7F]">{job.matchScore}% Match</span>
                      </div>
                    </div>

                    {/* Verified Badge */}
                    {job.verified && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.15, type: 'spring', stiffness: 200 }}
                        className="ml-4 px-4 py-2 bg-[#00FF7F]/10 backdrop-blur-sm rounded-xl border border-[#00FF7F]/30 flex items-center gap-2 shadow-[0_0_20px_rgba(0,255,127,0.3)]"
                      >
                        <div className="w-5 h-5 bg-[#00FF7F] rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-black font-bold" />
                        </div>
                        <span className="text-sm font-bold text-[#00FF7F] whitespace-nowrap">Verified Genuine</span>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TRUST INDICATORS */}
      <section className="py-16 border-y border-white/5 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#22D3EE]/5 to-transparent"></div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-[#22D3EE] mb-2">50+</div>
              <div className="text-sm text-gray-400">Job Platforms</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#00FF7F] mb-2">Prototype</div>
              <div className="text-sm text-gray-400">Validated on large datasets</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#22D3EE] mb-2">AI-Ranked</div>
              <div className="text-sm text-gray-400">Fit-based scoring</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#00FF7F] mb-2">24/7</div>
              <div className="text-sm text-gray-400">AI Monitoring</div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl font-bold leading-tight text-white">
              Job search is <span className="text-[#22D3EE]">broken</span>
            </h2>
            <div className="space-y-4">
              {[
                'Scattered across 20+ platforms',
                'Duplicate applications waste hours',
                'Black box ATS rejection',
                'Zero feedback loop',
              ].map((pain, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                  <p className="text-lg text-gray-300">{pain}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
              <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, rotate: -5 }}
                    whileInView={{ opacity: 1, rotate: (i - 2) * 2 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="h-16 bg-white/5 rounded-lg border border-red-500/20 flex items-center px-4"
                  >
                    <div className="w-full h-3 bg-gradient-to-r from-red-500/20 to-transparent rounded"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#22D3EE]/5 to-transparent pointer-events-none"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">
              Autonomous <span className="text-[#00FF7F]">job search</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              AI agents that work 24/7 to find and apply to your perfect role
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-[#22D3EE]/50 transition-all duration-300 shadow-[0_0_20px_rgba(34,211,238,0.1)] hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#22D3EE]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#22D3EE] to-[#00FF7F] rounded-xl flex items-center justify-center mb-6 text-black group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">
              From profile to <span className="text-[#22D3EE]">interview</span>
            </h2>
            <p className="text-xl text-gray-400">Three steps. Zero manual work.</p>
          </div>

          <div className="relative">
            {/* Connection line */}
            <div className="hidden md:block absolute top-14 left-0 right-0 h-0.5 bg-gradient-to-r from-[#22D3EE] to-[#00FF7F]"></div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="relative w-28 h-28 bg-gradient-to-br from-[#22D3EE] to-[#00FF7F] rounded-full flex items-center justify-center text-black text-3xl font-bold shadow-[0_0_40px_rgba(34,211,238,0.5)] z-10">
                      {step.number}
                    </div>
                    <h3 className="text-xl font-bold text-white">{step.title}</h3>
                    <p className="text-gray-400">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-20 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00FF7F]/5 to-transparent pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">
              Simple, <span className="text-[#00FF7F]">transparent</span> pricing
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
              Choose the plan that fits your job search journey
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center gap-4 p-2 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-gradient-to-r from-[#22D3EE] to-[#00FF7F] text-black'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all relative ${
                  billingCycle === 'yearly'
                    ? 'bg-gradient-to-r from-[#22D3EE] to-[#00FF7F] text-black'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Yearly
                <span className="absolute -top-2 -right-2 px-2 py-0.5 bg-[#00FF7F] text-black text-[10px] font-bold rounded-full">
                  SAVE 25%
                </span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`relative p-8 rounded-2xl border ${
                  tier.highlighted
                    ? 'bg-gradient-to-br from-[#22D3EE]/10 to-[#00FF7F]/10 border-[#22D3EE]/50 shadow-[0_0_40px_rgba(34,211,238,0.2)]'
                    : 'bg-white/5 backdrop-blur-md border-white/10'
                } transition-all duration-300 hover:scale-105`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#22D3EE] to-[#00FF7F] text-black text-sm font-bold rounded-full">
                    MOST POPULAR
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-bold text-white">{tier.price}</span>
                    <span className="text-gray-400">{tier.period}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{tier.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#00FF7F] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowEmailModal(true)}
                  className={`w-full py-3 rounded-xl font-semibold transition-all ${
                    tier.highlighted
                      ? 'bg-gradient-to-r from-[#22D3EE] to-[#00FF7F] text-black shadow-[0_0_20px_rgba(34,211,238,0.4)]'
                      : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {tier.cta}
                </motion.button>

                {tier.highlighted && billingCycle === 'yearly' && (
                  <div className="mt-4 text-center">
                    <p className="text-sm text-[#00FF7F]">
                      💰 Just ₹833/month - Save 2+ months free!
                    </p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Additional Savings Note */}
          {billingCycle === 'yearly' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12 text-center"
            >
              <div className="inline-flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-[#22D3EE]/10 to-[#00FF7F]/10 border border-[#22D3EE]/30 rounded-xl">
                <Sparkles className="w-5 h-5 text-[#00FF7F]" />
                <p className="text-white">
                  <span className="font-bold text-[#00FF7F]">Yearly saves ₹2,989</span> - that's 2.5 months free!
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">
              Why <span className="text-[#00FF7F]">Job Pilot</span>?
            </h2>
            <p className="text-xl text-gray-400">Not another job board</p>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-white/10">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-[#22D3EE]/10 to-[#00FF7F]/10 border-b border-white/10">
                <tr>
                  <th className="px-6 py-5 text-left text-sm font-bold text-gray-300">Feature</th>
                  <th className="px-6 py-5 text-center text-sm font-bold text-[#00FF7F]">Job Pilot</th>
                  <th className="px-6 py-5 text-center text-sm font-bold text-gray-500">Traditional</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {comparisonData.map((row, i) => (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="hover:bg-white/5 transition-colors"
                  >
                    <td className="px-6 py-4 text-gray-300">{row.feature}</td>
                    <td className="px-6 py-4 text-center">
                      {row.jobPilot && (
                        <div className="w-8 h-8 bg-[#00FF7F] rounded-full flex items-center justify-center mx-auto">
                          <Check className="w-5 h-5 text-black font-bold" />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {!row.others && <span className="text-gray-600 text-2xl">—</span>}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white">
              Loved by <span className="text-[#22D3EE]">job seekers</span>
            </h2>
          </div>

          <div className="relative h-64">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: i === currentTestimonial ? 1 : 0,
                  x: i === currentTestimonial ? 0 : i < currentTestimonial ? -100 : 100,
                }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10">
                  <p className="text-xl text-gray-300 italic mb-6">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-bold text-white text-lg">{testimonial.name}</p>
                    <p className="text-gray-400">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentTestimonial(i)}
                className={`h-2 rounded-full transition-all ${
                  i === currentTestimonial ? 'bg-[#22D3EE] w-8' : 'bg-gray-700 w-2'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#22D3EE]/20 via-[#00FF7F]/20 to-[#22D3EE]/20"></div>
        <div className="absolute inset-0 bg-geometric-grid opacity-20"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-white">
            Stop searching.
            <br />
            <span className="text-[#00FF7F]">Start landing.</span>
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Join thousands using AI to 10x their job search
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowEmailModal(true)}
            className="px-12 py-5 bg-gradient-to-r from-[#22D3EE] to-[#00FF7F] text-black rounded-xl font-bold text-xl shadow-[0_0_40px_rgba(34,211,238,0.5)] hover:shadow-[0_0_60px_rgba(34,211,238,0.7)] transition-all duration-300"
          >
            Request Early Access →
          </motion.button>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 px-6 bg-[#070A0F] border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand Column */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Image 
                  src="/logo.jpg" 
                  alt="Job Pilot Logo" 
                  width={32} 
                  height={32}
                  className="rounded-lg"
                />
                <span className="text-xl font-bold bg-gradient-to-r from-[#22D3EE] to-[#00FF7F] bg-clip-text text-transparent">
                  Job Pilot
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                Next-generation agentic job search automation.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-gray-400 font-mono">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></span>
                PHASE 1: PROTOTYPE
              </div>
            </div>

            {/* Product Column */}
            <div>
              <h4 className="font-semibold mb-4 text-gray-300">Product</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#features" className="hover:text-[#22D3EE] transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-[#22D3EE] transition-colors">How it Works</a></li>
                <li><a href="#pricing" className="hover:text-[#22D3EE] transition-colors">Pricing</a></li>
              </ul>
            </div>

            {/* Resources Column */}
            <div>
              <h4 className="font-semibold mb-4 text-gray-300">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-[#22D3EE] transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-[#22D3EE] transition-colors">AI Ethics</a></li>
                <li><a href="#" className="hover:text-[#22D3EE] transition-colors">System Status</a></li>
              </ul>
            </div>

            {/* Legal Column */}
            <div>
              <h4 className="font-semibold mb-4 text-gray-300">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-[#22D3EE] transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[#22D3EE] transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>© 2026 Job Pilot. Built for Blueprint 2025.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#22D3EE] transition-colors">Twitter</a>
              <a href="#" className="hover:text-[#22D3EE] transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-[#22D3EE] transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>

      {/* DEMO MODAL */}
      <AnimatePresence>
        {showDemoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setShowDemoModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0B0E14] border border-white/10 rounded-2xl p-8 max-w-2xl w-full relative"
            >
              <button
                onClick={() => setShowDemoModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-[#22D3EE] to-[#00FF7F] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-10 h-10 text-black" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">Demo Coming Soon!</h3>
                <p className="text-gray-400 mb-6">
                  We're putting the finishing touches on our demo video. It will showcase:
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  'AI agents scanning 50+ job platforms in real-time',
                  'Smart matching algorithm finding your perfect roles',
                  'Automated application process with ATS optimization',
                  'Dashboard showing your application pipeline',
                ].map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3 p-4 bg-white/5 rounded-lg border border-white/10"
                  >
                    <Check className="w-5 h-5 text-[#00FF7F] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-[#22D3EE]/10 to-[#00FF7F]/10 border border-[#22D3EE]/30 rounded-xl p-6 mb-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#22D3EE] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-semibold mb-2">Get notified when demo is live</p>
                    <p className="text-gray-400 text-sm">Join our early access list and be the first to see Job Pilot in action.</p>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setShowDemoModal(false);
                  setShowEmailModal(true);
                }}
                className="w-full py-4 bg-gradient-to-r from-[#22D3EE] to-[#00FF7F] text-black rounded-xl font-bold text-lg shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:shadow-[0_0_40px_rgba(34,211,238,0.6)] transition-all duration-300"
              >
                Request Early Access
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EMAIL MODAL */}
      <AnimatePresence>
        {showEmailModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setShowEmailModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0B0E14] border border-white/10 rounded-2xl p-8 max-w-md w-full relative"
            >
              <button
                onClick={() => setShowEmailModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {!emailSubmitted ? (
                <>
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#22D3EE] to-[#00FF7F] rounded-full flex items-center justify-center mx-auto mb-6">
                      <Zap className="w-10 h-10 text-black" />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-4">Join Early Access</h3>
                    <p className="text-gray-400">
                      Be among the first to experience AI-powered job search automation
                    </p>
                  </div>

                  <form onSubmit={handleEmailSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="email"
                          id="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          placeholder="your@email.com"
                          className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#22D3EE]/50 focus:ring-2 focus:ring-[#22D3EE]/20 transition-all"
                        />
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-[#22D3EE] to-[#00FF7F] text-black rounded-xl font-bold text-lg shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:shadow-[0_0_40px_rgba(34,211,238,0.6)] transition-all duration-300"
                    >
                      Request Early Access
                    </motion.button>

                    <p className="text-xs text-gray-500 text-center">
                      By submitting, you agree to receive updates about Job Pilot. Unsubscribe anytime.
                    </p>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-[#00FF7F] rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-black" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">You're on the list!</h3>
                  <p className="text-gray-400">
                    We'll notify you as soon as early access opens.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default JobPilotLanding;