'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import ContactUsForm from '@/app/contact-us/components/ContactForm';

// Types
interface FAQItem {
  question: string;
  answer: string;
}

// SVG Icons as components
const TargetIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2" fill="none" />
    <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="2" fill="none" />
    <circle cx="32" cy="32" r="12" stroke="currentColor" strokeWidth="2" fill="none" />
    <circle cx="32" cy="32" r="4" fill="currentColor" />
  </svg>
);

const TrustIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 6L8 18v16c0 14.4 10.24 27.84 24 32 13.76-4.16 24-17.6 24-32V18L32 6z" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M24 32l6 6 12-12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LeadershipIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 8l6 12 14 2-10 10 2 14-12-6-12 6 2-14-10-10 14-2 6-12z" stroke="currentColor" strokeWidth="2" fill="none" />
  </svg>
);

const IntegratedIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="16" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
    <circle cx="16" cy="48" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
    <circle cx="48" cy="48" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M32 24v8M24 44l-4-8M40 44l4-8" stroke="currentColor" strokeWidth="2" />
    <circle cx="32" cy="36" r="4" fill="currentColor" />
  </svg>
);

const ContentIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="8" width="44" height="48" rx="4" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M18 20h28M18 30h28M18 40h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const WebinarIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="12" width="48" height="32" rx="4" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M28 24l12 8-12 8V24z" fill="currentColor" />
    <path d="M24 52h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M32 44v8" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const CampaignIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 28l32-12v32L12 36V28z" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M44 16v32" stroke="currentColor" strokeWidth="2" />
    <circle cx="52" cy="32" r="6" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M12 32h-4v4h4" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const ResearchIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="28" cy="28" r="16" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M40 40l14 14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M20 28h16M28 20v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const EventIcon = () => (
  <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="16" width="48" height="40" rx="4" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M8 28h48" stroke="currentColor" strokeWidth="2" />
    <path d="M20 8v16M44 8v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="24" cy="40" r="4" fill="currentColor" />
    <circle cx="40" cy="40" r="4" fill="currentColor" />
  </svg>
);

const HospitalIcon = () => (
  <svg viewBox="0 0 48 48" className="w-8 h-8" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 4L4 16v28h40V16L24 4zm0 4l16 10v24H8V18l16-10zm-4 14h-4v4h4v4h4v-4h4v-4h-4v-4h-4v4z" />
  </svg>
);

const PharmaIcon = () => (
  <svg viewBox="0 0 48 48" className="w-8 h-8" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M38 8H10c-2.2 0-4 1.8-4 4v24c0 2.2 1.8 4 4 4h28c2.2 0 4-1.8 4-4V12c0-2.2-1.8-4-4-4zm-14 26h-4v-8h-8v-4h8v-8h4v8h8v4h-8v8z" />
  </svg>
);

const TechIcon = () => (
  <svg viewBox="0 0 48 48" className="w-8 h-8" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 8H8c-2.2 0-4 1.8-4 4v20c0 2.2 1.8 4 4 4h12v4h-4v2h16v-2h-4v-4h12c2.2 0 4-1.8 4-4V12c0-2.2-1.8-4-4-4zm0 24H8V12h32v20z" />
  </svg>
);

const GovIcon = () => (
  <svg viewBox="0 0 48 48" className="w-8 h-8" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 4L4 14v4h40v-4L24 4zM8 22v18h8V22H8zm12 0v18h8V22h-8zm12 0v18h8V22h-8zM4 44h40v-2H4v2z" />
  </svg>
);

const AcademicIcon = () => (
  <svg viewBox="0 0 48 48" className="w-8 h-8" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 4L2 16l22 12 18-9.82V34h4V16L24 4zM8 26.36v10.18L24 44l16-7.46V26.36L24 34 8 26.36z" />
  </svg>
);

const NGOIcon = () => (
  <svg viewBox="0 0 48 48" className="w-8 h-8" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 4C12.96 4 4 12.96 4 24s8.96 20 20 20 20-8.96 20-20S35.04 4 24 4zm-2 30l-10-10 2.82-2.82L22 28.34l13.18-13.18L38 18 22 34z" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Animated Counter Component
const AnimatedCounter: React.FC<{ end: number; suffix?: string; duration?: number }> = ({ 
  end, 
  suffix = '', 
  duration = 2000 
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// FAQ Item Component
const FAQItemComponent: React.FC<{ item: FAQItem; index: number }> = ({ item, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="border-b border-slate-200 last:border-0"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-lg font-medium text-slate-800 group-hover:text-cyan-600 transition-colors pr-4">
          {item.question}
        </span>
        <span className={`transform transition-transform duration-300 text-cyan-500 ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDownIcon />
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-40 pb-6' : 'max-h-0'}`}>
        <p className="text-slate-600 leading-relaxed">{item.answer}</p>
      </div>
    </div>
  );
};

// Main Component
const PartnershipPage: React.FC = () => {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const valueProps = [
    { icon: <TargetIcon />, title: 'Targeted Healthcare Audience', desc: 'Reach doctors, hospital leaders, administrators, policymakers, and healthcare decision-makers across India.' },
    { icon: <TrustIcon />, title: 'Credibility & Trust', desc: 'VOH is a respected healthcare knowledge platform known for authentic conversations and industry respect.' },
    { icon: <LeadershipIcon />, title: 'Thought Leadership Positioning', desc: 'We position your brand as a knowledge partner, not a promoter.' },
    { icon: <IntegratedIcon />, title: 'Integrated Media Presence', desc: 'Website, interviews, events, webinars, roundtables, social media, newsletters — one integrated ecosystem.' }
  ];

  const collaborationTypes = [
    { icon: <ContentIcon />, title: 'Co-Branded Knowledge Content', desc: 'Articles, expert interviews, case studies, awareness stories, and healthcare features.' },
    { icon: <WebinarIcon />, title: 'Webinars, Panels & Roundtables', desc: 'Co-host discussions with healthcare experts and leaders.' },
    { icon: <CampaignIcon />, title: 'Healthcare Campaigns & Awareness Drives', desc: 'Disease awareness, training programs, public health initiatives, education campaigns.' },
    { icon: <ResearchIcon />, title: 'Research Reports & Whitepapers', desc: 'Industry surveys, insight reports, and knowledge publications.' },
    { icon: <EventIcon />, title: 'Event Partnerships', desc: 'VOH summits, awards, leadership forums, and conferences.' }
  ];

  const partners = [
    { icon: <HospitalIcon />, name: 'Hospitals & Healthcare Institutions' },
    { icon: <PharmaIcon />, name: 'Pharmaceutical & Medical Device Companies' },
    { icon: <TechIcon />, name: 'HealthTech & Digital Health Startups' },
    { icon: <GovIcon />, name: 'Government & Public Health Bodies' },
    { icon: <AcademicIcon />, name: 'Medical Associations & Academic Institutions' },
    { icon: <NGOIcon />, name: 'NGOs & Health Advocacy Groups' }
  ];

  const processSteps = [
    { step: '01', title: 'Connect', desc: 'Share your collaboration objective with us.' },
    { step: '02', title: 'Strategy & Alignment', desc: 'We design a tailored engagement plan.' },
    { step: '03', title: 'Execution', desc: 'Content, events, campaigns, or knowledge initiatives go live.' },
    { step: '04', title: 'Impact Measurement', desc: 'We share engagement insights and outcomes.' }
  ];

  const stats = [
    { value: 500, suffix: '+', label: 'Healthcare Leaders Featured' },
    { value: 100, suffix: '+', label: 'Knowledge Sessions Conducted' },
    { value: 1, suffix: 'M+', label: 'Healthcare Audience Reach' }
  ];

  const faqs: FAQItem[] = [
    { question: 'What type of collaborations are ideal?', answer: 'Initiatives that promote healthcare knowledge, awareness, training, innovation, or thought leadership.' },
    { question: 'Do you offer advertising?', answer: 'We focus on knowledge-driven collaborations and meaningful engagement, not traditional ads.' },
    { question: 'How soon can we start?', answer: 'Once we understand your objective, we propose a plan within a few days.' }
  ];


  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      {/* Custom Font Import via style tag */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800&display=swap');
        
        :root {
          --font-heading: 'Outfit', sans-serif;
          --font-body: 'Plus Jakarta Sans', sans-serif;
          --color-primary: #0891b2;
          --color-primary-dark: #0e7490;
          --color-secondary: #1d4ed8;
          --color-accent: #06b6d4;
        }
        
        .font-heading { font-family: var(--font-heading); }
        .font-body { font-family: var(--font-body); }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(8, 145, 178, 0.3); }
          50% { box-shadow: 0 0 40px rgba(8, 145, 178, 0.6); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
        .animate-slide-up { animation: slide-up 0.6s ease-out forwards; }
        .animate-gradient { 
          background-size: 200% 200%;
          animation: gradient-shift 8s ease infinite;
        }
        
        .hero-gradient {
          background: linear-gradient(135deg, #f0f9ff 0%, #ecfeff 25%, #f0f9ff 50%, #e0f2fe 75%, #ecfeff 100%);
        }
        
        .card-hover {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
        }
        
        .text-gradient {
          background: linear-gradient(135deg, #1d4ed8 0%, #0891b2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .text-gradient-cyan {
          background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #0891b2 0%, #0e7490 100%);
          transition: all 0.3s ease;
        }
        
        .btn-primary:hover {
          background: linear-gradient(135deg, #0e7490 0%, #155e75 100%);
          transform: translateY(-2px);
          box-shadow: 0 10px 30px -10px rgba(8, 145, 178, 0.5);
        }
        
        .btn-blue {
          background: linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%);
          transition: all 0.3s ease;
        }
        
        .btn-blue:hover {
          background: linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%);
          transform: translateY(-2px);
          box-shadow: 0 10px 30px -10px rgba(29, 78, 216, 0.5);
        }
        
        .input-focus:focus {
          border-color: #0891b2;
          box-shadow: 0 0 0 3px rgba(8, 145, 178, 0.1);
        }
      `}</style>

      {/* SECTION 1 - HERO */}
      <section className="relative min-h-50vh sm:min-h-screen hero-gradient overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Floating Shapes */}
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-emerald-200/30 blur-3xl animate-float" />
          <div className="absolute bottom-32 right-20 w-96 h-96 rounded-full bg-sky-200/30 blur-3xl animate-float" style={{ animationDelay: '-2s' }} />
          <div className="absolute top-1/2 left-1/3 w-48 h-48 rounded-full bg-teal-200/20 blur-2xl animate-float" style={{ animationDelay: '-4s' }} />
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `linear-gradient(#059669 1px, transparent 1px), linear-gradient(90deg, #059669 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} />
          
          {/* Medical Cross Pattern */}
          <svg className="absolute top-40 right-32 w-24 h-24 text-emerald-200/40 animate-float" viewBox="0 0 100 100" style={{ animationDelay: '-1s' }}>
            <rect x="40" y="10" width="20" height="80" fill="currentColor" />
            <rect x="10" y="40" width="80" height="20" fill="currentColor" />
          </svg>
          
          <svg className="absolute bottom-40 left-20 w-16 h-16 text-sky-200/40 animate-float" viewBox="0 0 100 100" style={{ animationDelay: '-3s' }}>
            <rect x="40" y="10" width="20" height="80" fill="currentColor" />
            <rect x="10" y="40" width="80" height="20" fill="currentColor" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-10 pb-10 lg:pt-10 lg:pb-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-slide-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-cyan-100 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                <span className="text-sm font-medium text-cyan-700 font-body">Healthcare Media Partnership</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight font-heading">
                <span className="text-slate-800">Partner With</span>
                <br />
                {/* <span className="text-gradient">Voice of Healthcare</span> */}
                <span className="bg-linear-to-r from-[#048DEF] to-[#02BD9A] bg-clip-text text-transparent">
  Voice of Healthcare
</span>

              </h1>
              
              <p className="text-xl lg:text-2xl text-slate-600 leading-relaxed max-w-xl font-body">
                Collaborate with India&apos;s most trusted healthcare media platform to create meaningful conversations, credible visibility, and measurable impact across the healthcare ecosystem.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/contact-us"
                  className="bg-[#02BD9A] px-8 py-4 rounded-xl text-white font-semibold text-lg inline-flex items-center justify-center gap-3 font-body"
                >
                  Start a Collaboration
                  <ArrowRightIcon />
                </Link>
                {/* <button className="px-8 py-4 rounded-xl bg-white border-2 border-slate-200 text-slate-700 font-semibold text-lg hover:border-emerald-300 hover:bg-emerald-50 transition-all duration-300 font-body">
                  Download Partnership Deck
                </button> */}
              </div>
              
              {/* Trust Indicators */}
              <div className="flex items-center gap-6 pt-6">
                <div className="flex -space-x-2">
                  {[
                    'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772368234752%3A0.7656262012315127.png',
                    'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772368298612%3A0.33580553770955857.png',
                    'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772368324468%3A0.9908029345429277.png',
                    'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772368351866%3A0.6629722127304429.png',
                    'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772368396487%3A0.47043695135547114.png',
                    'https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772368420712%3A0.5658527915617253.png',
                  ].map((src, i) => (
                    <img key={i} src={src} alt={`Partner ${i + 1}`} className="w-14 h-14 rounded-full border-2 border-white" />
                  ))}
                </div>
                <p className="text-sm text-slate-500 font-body">
                  <span className="font-semibold text-slate-700">100+ Organizations</span>
                  <br />trust VOH for healthcare partnerships
                </p>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative hidden lg:block">
              <div className="relative">
                {/* Main Image Container */}
                <div className="relative rounded-3xl overflow-hidden">
                  <img 
                    // src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop"
                    src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772195279231%3A0.44278895698586695.png"
                    alt="Healthcare professionals collaborating"
                    className="w-full h-auto object-cover"
                  />
                  {/* Overlay gradient */}
                  {/* <div className="absolute inset-0 bg-linear-to-tr from-cyan-900/30 via-transparent to-transparent" /> */}
                </div>
                
                {/* Floating Stats Card */}
                {/* <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 border border-cyan-100">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white">
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-800 font-heading">500+</p>
                      <p className="text-sm text-slate-500 font-body">Leaders Featured</p>
                    </div>
                  </div>
                </div>
                 */}
                {/* Floating Badge Card */}
                {/* <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-blue-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                      <CheckIcon />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm font-heading">Trusted Platform</p>
                      <p className="text-xs text-slate-500 font-body">Since 2018</p>
                    </div>
                  </div>
                </div> */}
                
                {/* Decorative Elements */}
                <div className="absolute -z-10 -top-8 -right-8 w-32 h-32 rounded-full bg-cyan-200/50 blur-2xl" />
                <div className="absolute -z-10 -bottom-8 -left-8 w-40 h-40 rounded-full bg-blue-200/50 blur-2xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        {/* <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" />
          </svg>
        </div> */}
      </section>

      {/* SECTION 2 - WHY COLLABORATE */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Heading with Background Illustration */}
            <div className="relative">
              {/* Background SVG Illustration - Gear with Healthcare Worker */}
              <svg 
                className="absolute inset-0 w-full h-full opacity-[0.15]" 
                viewBox="0 0 400 400" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Large Gear */}
                <path 
                  d="M200 80l15-30h20l15 30 30-15 15 15 15 15-15 30 30 15v20l-30 15 15 30-15 15-15 15-30-15-15 30h-20l-15-30-30 15-15-15-15-15 15-30-30-15v-20l30-15-15-30 15-15 15-15 30 15z" 
                  stroke="#06b6d4" 
                  strokeWidth="3" 
                  fill="none"
                  transform="translate(-20, 20) scale(1.3)"
                />
                <circle cx="220" cy="180" r="60" stroke="#06b6d4" strokeWidth="3" fill="none" transform="translate(-20, 20) scale(1.3)" />
                
                {/* Healthcare Worker Silhouette */}
                <g transform="translate(130, 100) scale(1.2)" stroke="#0891b2" strokeWidth="2.5" fill="none">
                  {/* Head */}
                  <circle cx="70" cy="45" r="25" />
                  {/* Body/Coat */}
                  <path d="M45 70 L45 150 L95 150 L95 70" />
                  {/* Collar/V-neck */}
                  <path d="M45 70 L70 95 L95 70" />
                  {/* Arms */}
                  <path d="M45 80 L25 120" />
                  <path d="M95 80 L115 120" />
                  {/* Stethoscope */}
                  <path d="M60 95 Q50 110 55 130" />
                  <circle cx="55" cy="135" r="8" />
                  {/* Clipboard */}
                  <rect x="100" y="100" width="30" height="40" rx="3" />
                  <line x1="105" y1="115" x2="125" y2="115" />
                  <line x1="105" y1="125" x2="120" y2="125" />
                </g>
                
                {/* Small decorative elements */}
                <circle cx="80" cy="100" r="4" fill="#06b6d4" opacity="0.5" />
                <circle cx="320" cy="280" r="6" fill="#0891b2" opacity="0.5" />
                <path d="M60 250 L80 250 L70 230 Z" fill="#06b6d4" opacity="0.3" />
              </svg>
              
              <div className="relative z-10 py-8">
                <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight font-heading">
                  <span className="text-slate-800">Why</span>
                  <br />
                  <span className="text-gradient-cyan">Collaborate</span>
                  <br />
                  <span className="text-slate-800">With Us?</span>
                </h2>
              </div>
            </div>
            
            {/* Right Side - Content with Left Border */}
            <div className="relative pl-8 border-l-4 border-cyan-500">
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-body">
                <p>
                  <span className="font-bold text-gradient-cyan">Voice of Healthcare</span>{' '}
                  connects healthcare leaders, clinicians, policymakers, innovators, and institutions through powerful storytelling, knowledge exchange, and industry dialogue.
                </p>
                <p>
                  <span className="font-semibold text-slate-800">We don&apos;t offer advertisements.</span>
                  <br />
                  We build healthcare narratives, education initiatives, and thought leadership platforms that create real influence.
                </p>
                <p>
                  If your organisation is working to improve healthcare outcomes, awareness, education, or innovation — <span className="font-semibold text-slate-800">this is where your story belongs.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 - VALUE PROPOSITIONS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-800 font-heading">
              What Makes Voice of Healthcare a Powerful Partner?
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Side - Text Content */}
            <div className="space-y-6">
              <p className="text-lg text-slate-600 leading-relaxed font-body">
                Reach doctors, hospital leaders, administrators, policymakers, and healthcare decision-makers across India.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-body">
                VOH is a respected healthcare knowledge platform known for authentic conversations and industry respect.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-body">
                We position your brand as a knowledge partner, not a promoter.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-body">
                Website, interviews, events, webinars, roundtables, social media, newsletters — one integrated ecosystem.
              </p>
            </div>
            
            {/* Right Side - Image */}
            <div className="relative flex items-center justify-center">
              <div className="relative w-full max-w-[450px]">
                <img 
                  src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1772737239674%3A0.5547716520556014.png"
                  alt="VOH Partnership - Targeted Healthcare Audience, Credibility & Trust, Thought Leadership Positioning, Integrated Media Presence"
                  className="w-full h-auto"
                />
                {/* Fallback placeholder if image doesn't load */}
                <div className="absolute inset-0 flex items-center justify-center bg-slate-100 rounded-2xl" style={{ display: 'none' }}>
                  <p className="text-slate-400 text-sm font-body">Partnership Diagram</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 - COLLABORATION OPPORTUNITIES */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="flex justify-center mb-4">
              {/* <span className="w-10 h-1 bg-cyan-500 rounded-full"></span> */}
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold text-slate-800 font-heading">Ways You Can Collaborate With Us</h2>
          </div>
          
          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Card 1 - Co-Branded Knowledge Content */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-shadow duration-300">
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-cyan-50 flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-cyan-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z" />
                  <path d="M7 7h10M7 11h10M7 15h6" strokeLinecap="round" />
                </svg>
              </div>
              
              {/* Title with Arrow */}
              <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2 font-heading group cursor-pointer">
                Co-Branded Content
                <svg className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </h3>
              
              {/* Description */}
              <p className="text-slate-500 text-sm leading-relaxed mb-5 font-body">
                Collaborate with our content team to craft stories that convey your brand&apos;s expertise and position it as a thought leader.
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-slate-600 font-medium font-body">
                <span className="flex items-center">Expert Interviews <span className="ml-3 text-slate-300">|</span></span>
                <span className="flex items-center">Case Studies <span className="ml-3 text-slate-300">|</span></span>
                <span>Feature Articles</span>
              </div>
            </div>
            
            {/* Card 2 - Webinars & Panels */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-shadow duration-300">
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-cyan-50 flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-cyan-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="4" width="18" height="14" rx="2" />
                  <path d="M8 20h8M12 18v2" strokeLinecap="round" />
                  <path d="M9 10l4 2.5L9 15V10z" fill="currentColor" stroke="none" />
                </svg>
              </div>
              
              {/* Title with Arrow */}
              <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2 font-heading group cursor-pointer">
                Webinars & Panels
                <svg className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </h3>
              
              {/* Description */}
              <p className="text-slate-500 text-sm leading-relaxed mb-5 font-body">
                Co-host engaging discussions with healthcare experts and leaders through virtual panels and knowledge sessions.
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-slate-600 font-medium font-body">
                <span className="flex items-center">Expert Panels <span className="ml-3 text-slate-300">|</span></span>
                <span className="flex items-center">CME Webinars <span className="ml-3 text-slate-300">|</span></span>
                <span>Roundtables</span>
              </div>
            </div>
            
            {/* Card 3 - Bespoke Events */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-shadow duration-300">
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-cyan-50 flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-cyan-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M3 10h18" />
                  <path d="M8 2v4M16 2v4" strokeLinecap="round" />
                  <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" strokeLinecap="round" strokeWidth="2" />
                </svg>
              </div>
              
              {/* Title with Arrow */}
              <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2 font-heading group cursor-pointer">
                Bespoke Events
                <svg className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </h3>
              
              {/* Description */}
              <p className="text-slate-500 text-sm leading-relaxed mb-5 font-body">
                Make a mark by crafting experiential events such as roundtable discussions, conferences, or awards with our expertise.
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-slate-600 font-medium font-body">
                <span className="flex items-center">Roundtables <span className="ml-3 text-slate-300">|</span></span>
                <span className="flex items-center">Experiential Events <span className="ml-3 text-slate-300">|</span></span>
                <span className="flex items-center">Roadshows <span className="ml-3 text-slate-300">|</span></span>
                <span>IP Events & Awards</span>
              </div>
            </div>
            
            {/* Card 4 - Integrated Campaigns */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-shadow duration-300">
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-cyan-50 flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-cyan-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              
              {/* Title with Arrow */}
              <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2 font-heading group cursor-pointer">
                Integrated Campaigns
                <svg className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </h3>
              
              {/* Description */}
              <p className="text-slate-500 text-sm leading-relaxed mb-5 font-body">
                Launch campaigns through multiple channels including microsites, emailers, newsletters, social media & WhatsApp.
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-slate-600 font-medium font-body">
                <span className="flex items-center">Customised Campaigns <span className="ml-3 text-slate-300">|</span></span>
                <span>Media Partnership</span>
              </div>
            </div>
            
            {/* Card 5 - Research & Reports */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-shadow duration-300">
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-cyan-50 flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-cyan-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                  <path d="M8 11h6M11 8v6" strokeLinecap="round" />
                </svg>
              </div>
              
              {/* Title with Arrow */}
              <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2 font-heading group cursor-pointer">
                Research & Reports
                <svg className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </h3>
              
              {/* Description */}
              <p className="text-slate-500 text-sm leading-relaxed mb-5 font-body">
                Create authoritative industry surveys, insight reports, and whitepapers that position you as a knowledge leader.
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-slate-600 font-medium font-body">
                <span className="flex items-center">Industry Surveys <span className="ml-3 text-slate-300">|</span></span>
                <span className="flex items-center">Whitepapers <span className="ml-3 text-slate-300">|</span></span>
                <span>Data Reports</span>
              </div>
            </div>
            
            {/* Card 6 - Advertorial */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-shadow duration-300">
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-cyan-50 flex items-center justify-center mb-5">
                <svg className="w-7 h-7 text-cyan-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 6h16M4 12h16M4 18h10" strokeLinecap="round" />
                  <path d="M19 15l2 2-2 2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              
              {/* Title with Arrow */}
              <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2 font-heading group cursor-pointer">
                Advertorial
                <svg className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </h3>
              
              {/* Description */}
              <p className="text-slate-500 text-sm leading-relaxed mb-5 font-body">
                Collaborate with our content team to craft stories that convey your brand&apos;s ideology and position it as the leader.
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-slate-600 font-medium font-body">
                <span className="flex items-center">Immersive Advertorials <span className="ml-3 text-slate-300">|</span></span>
                <span className="flex items-center">Website Widget <span className="ml-3 text-slate-300">|</span></span>
                <span className="flex items-center">Leader&apos;s Speak <span className="ml-3 text-slate-300">|</span></span>
                <span className="flex items-center">Newsletter <span className="ml-3 text-slate-300">|</span></span>
                <span>Sponsorship</span>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* SECTION 5 - WHO WE WORK WITH */}
      <section className="py-24 bg-linear-to-br from-blue-900 via-cyan-800 to-blue-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-white/10 text-cyan-200 text-sm font-semibold mb-4 font-body">Our Partners</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 font-heading">Who We Work With</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((partner, i) => (
              <div 
                key={i}
                className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform duration-300">
                    {partner.icon}
                  </div>
                  <span className="text-white font-semibold font-body">{partner.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 - PROCESS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-4 font-body">How It Works</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6 font-heading">Our Collaboration Process</h2>
          </div>
          
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-linear-to-r from-cyan-200 via-blue-300 to-cyan-200" />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, i) => (
                <div key={i} className="relative text-center">
                  {/* Step Number */}
                  <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-linear-to-br from-cyan-500 to-blue-600 text-white text-2xl font-bold mb-6 shadow-xl shadow-cyan-500/30 font-heading">
                    {step.step}
                    <div className="absolute inset-0 rounded-full bg-white/20 animate-ping opacity-30" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3 font-heading">{step.title}</h3>
                  <p className="text-slate-600 font-body">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 - IMPACT */}
      <section className="py-12 bg-linear-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-5xl mx-auto mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-cyan-50 text-cyan-600 text-sm font-semibold mb-4 font-body">Our Reach</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6 font-heading">Our Impact in the Healthcare Community</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {stats.map((stat, i) => (
              <div 
                key={i}
                className="bg-white rounded-3xl p-10 text-center shadow-sm border border-slate-100 card-hover"
              >
                <div className="text-5xl lg:text-6xl font-extrabold text-gradient mb-4 font-heading">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-lg text-slate-600 font-medium font-body">{stat.label}</p>
              </div>
            ))}
          </div>
          
          {/* Trust Logos Placeholder */}
          {/* <div className="bg-white rounded-3xl p-8 lg:p-12 border border-slate-100">
            <p className="text-center text-slate-500 mb-8 font-semibold font-body">Trusted by Leading Healthcare Organisations</p>
            <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="w-32 h-16 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 font-semibold font-body">
                  Partner {i}
                </div>
              ))}
            </div>
          </div> */}
        </div>
      </section>

      {/* SECTION 8 - CTA BAND */}
      <section className="py-20 bg-linear-to-r from-[#048DEF] to-[#02BD9A] relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-8 font-heading">
            Let&apos;s Build Something Meaningful for Healthcare — Together.
          </h2>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-xl bg-white text-cyan-700 font-bold text-lg hover:bg-cyan-50 transition-all duration-300 shadow-xl shadow-black/20 font-body"
          >
            Start Your Collaboration
            <ArrowRightIcon />
          </Link>
        </div>
      </section>

      {/* SECTION 9 - FAQ */}
      <section className="py-24 bg-linear-to-b from-slate-50 to-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-4 font-body">Questions</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 font-heading">Frequently Asked Questions</h2>
          </div>
          
          <div className="bg-white rounded-3xl p-8 lg:p-10 border border-slate-100 shadow-sm">
            {faqs.map((faq, i) => (
              <FAQItemComponent key={i} item={faq} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Us Modal */}
      {contactModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setContactModalOpen(false)}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <button
                onClick={() => setContactModalOpen(false)}
                className="absolute -top-4 -right-4 z-10 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg text-gray-500 hover:text-gray-800 transition-colors"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <ContactUsForm />
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      {/* <footer className="py-12 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h-2v-2h2v-2h2v2h2v2h-2v2z" />
                </svg>
              </div>
              <span className="text-white font-bold text-lg font-heading">Voice of Healthcare</span>
            </div>
            <p className="text-slate-400 text-sm font-body">© 2025 Voice of Healthcare. All rights reserved.</p>
          </div>
        </div>
      </footer> */}
    </div>
  );
};

export default PartnershipPage;