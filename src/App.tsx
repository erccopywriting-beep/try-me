import { useEffect, useRef, useState } from 'react';
import { Rocket, Sparkles, Stethoscope, Activity, Scissors, Heart, Bot, RefreshCw, Clock, MessageCircle, Timer, RotateCcw, TrendingUp, Share2, Target, Mail, MessageSquare, Phone, UserCheck, Search, Wrench, Zap, Instagram, Linkedin, Settings, Globe, PhoneCall, CheckCircle2, Cross, Utensils, Shirt, PawPrint, ShoppingCart } from 'lucide-react';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  const testimonials = [
    {
      text: "Moon Boy AI helped us book 40% more clients automatically.",
      icon: Scissors,
      industry: "Beauty Salon"
    },
    {
      text: "Now our phone never misses a call — our AI handles it.",
      icon: Stethoscope,
      industry: "Dental Practice"
    },
    {
      text: "Feels like having a full-time assistant, minus the cost.",
      icon: Heart,
      industry: "Pet Grooming"
    },
    {
      text: "We've saved 15 hours a week on customer follow-ups.",
      icon: Activity,
      industry: "Medical Spa"
    }
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="bg-black min-h-screen overflow-x-hidden">
      <div ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 stars-bg"></div>

        <div className="absolute inset-0 pointer-events-none">
          <div
            className="planet planet-1"
            style={{
              transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`,
            }}
          ></div>
          <div
            className="planet planet-2"
            style={{
              transform: `translate(${mousePosition.x * -15}px, ${mousePosition.y * -15}px)`,
            }}
          ></div>
          <div
            className="planet planet-3"
            style={{
              transform: `translate(${mousePosition.x * 10}px, ${mousePosition.y * 10}px)`,
            }}
          ></div>
        </div>

        <div
          className="astronaut-float"
          style={{
            transform: `translate(${mousePosition.x * 30}px, ${mousePosition.y * 30}px)`,
          }}
        >
          <div className="astronaut-glow"></div>
          <Rocket className="w-32 h-32 text-gold animate-pulse-slow" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <div className="mb-4 animate-fade-in-down">
            <span className="text-gold text-sm font-light tracking-[0.3em] uppercase glow-text">
              MoonBoyAI
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in-up text-white leading-tight">
            Never Miss Another <span className="text-gold glow-text-strong">Customer Inquiry</span> Again
          </h1>

          <p className="text-lg md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto animate-fade-in font-light leading-relaxed">
            We build time-saving systems that answer your phone 24/7, book appointments automatically, and follow up with customers so you never lose business to competitors.
          </p>

          <a href="https://link.moonboyai.com/booking/moon-boy-ai" target="_blank" rel="noopener noreferrer" className="cta-button group inline-block">
            <span className="relative z-10 flex items-center gap-3">
              Get Your Free Consultation
              <Rocket className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </span>
          </a>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
      </div>

      <section className="section-transition relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 stars-bg opacity-30"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 glow-text-strong">
              Trusted Across <span className="text-gold">Multiple</span> Industries
            </h2>
            <p className="text-lg md:text-xl text-gray-400 font-light max-w-3xl mx-auto">
              We've helped businesses in health, food, fashion, pet services, and e-commerce streamline their systems with AI.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12 items-center justify-items-center">
            <div
              className="industry-icon-wrapper"
              style={{
                transform: `translateY(${mousePosition.y * 5}px)`,
              }}
            >
              <Cross className="w-16 h-16 text-gold" />
              <p className="mt-4 text-sm text-gray-400 font-light">Health</p>
            </div>

            <div
              className="industry-icon-wrapper"
              style={{
                transform: `translateY(${mousePosition.y * -4}px)`,
              }}
            >
              <Utensils className="w-16 h-16 text-gold" />
              <p className="mt-4 text-sm text-gray-400 font-light">Food</p>
            </div>

            <div
              className="industry-icon-wrapper"
              style={{
                transform: `translateY(${mousePosition.y * 6}px)`,
              }}
            >
              <Shirt className="w-16 h-16 text-gold" />
              <p className="mt-4 text-sm text-gray-400 font-light">Fashion</p>
            </div>

            <div
              className="industry-icon-wrapper"
              style={{
                transform: `translateY(${mousePosition.y * -5}px)`,
              }}
            >
              <PawPrint className="w-16 h-16 text-gold" />
              <p className="mt-4 text-sm text-gray-400 font-light">Pet Services</p>
            </div>

            <div
              className="industry-icon-wrapper col-span-2 md:col-span-1"
              style={{
                transform: `translateY(${mousePosition.y * 4}px)`,
              }}
            >
              <ShoppingCart className="w-16 h-16 text-gold" />
              <p className="mt-4 text-sm text-gray-400 font-light">Ecommerce</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-transition relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 stars-bg opacity-20"></div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 glow-text-strong">
              Why Your Business Needs <span className="text-gold">AI Automation</span>
            </h2>
          </div>

          <div className="relative">
            <svg className="constellation-lines absolute inset-0 w-full h-full pointer-events-none hidden md:block" style={{ zIndex: 0 }}>
              <line x1="16%" y1="50%" x2="50%" y2="50%" className="constellation-line" />
              <line x1="50%" y1="50%" x2="84%" y2="50%" className="constellation-line" />
              <circle cx="16%" cy="50%" r="4" className="constellation-dot" />
              <circle cx="50%" cy="50%" r="4" className="constellation-dot" />
              <circle cx="84%" cy="50%" r="4" className="constellation-dot" />
            </svg>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              <div
                className="benefit-card transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                style={{
                  transform: `translate(${mousePosition.x * 5}px, ${mousePosition.y * 5}px)`,
                }}
              >
                <div className="benefit-icon-wrapper">
                  <Timer className="w-14 h-14 text-gold" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 glow-text">
                  Save <span className="text-3xl text-gold">15+</span> Hours Per Week
                </h3>
                <p className="text-gray-300 font-light leading-relaxed text-lg">
                  Stop answering the same questions over and over. AI handles FAQs, appointment bookings, and follow-ups automatically — so you can focus on what actually grows your business.
                </p>
              </div>

              <div
                className="benefit-card transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                style={{
                  transform: `translate(${mousePosition.x * -5}px, ${mousePosition.y * 5}px)`,
                }}
              >
                <div className="benefit-icon-wrapper">
                  <RotateCcw className="w-14 h-14 text-gold" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 glow-text">
                  Recover <span className="text-3xl text-gold">30%</span> of Lost Clients
                </h3>
                <p className="text-gray-300 font-light leading-relaxed text-lg">
                  Automatically reach out to customers who haven't returned in 30+ days. Send personalized reminders that bring them back — without you lifting a finger.
                </p>
              </div>

              <div
                className="benefit-card transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                style={{
                  transform: `translate(${mousePosition.x * 5}px, ${mousePosition.y * -5}px)`,
                }}
              >
                <div className="benefit-icon-wrapper">
                  <TrendingUp className="w-14 h-14 text-gold" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 glow-text">Never Miss a Booking Again</h3>
                <p className="text-gray-300 font-light leading-relaxed text-lg">
                  Every missed call is lost revenue. AI answers instantly 24/7, qualifies leads, and books appointments even while you sleep — so you never lose another customer to a competitor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-transition relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 stars-bg opacity-20"></div>
        <div className="floating-particles"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 glow-text-strong">
              Choose Your <span className="text-gold">AI System</span>
            </h2>
            <p className="text-xl text-gray-300 font-light max-w-3xl mx-auto">
              Pick the automation level that fits your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Card 1 - Smart Website */}
            <div className="relative pt-8">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gold/20 text-gold px-3 py-1 rounded-full text-xs font-semibold border border-gold/50">
                Foundation
              </div>
              <div className="service-card group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full min-h-[580px]">
                <div className="service-icon-wrapper mb-6">
                  <Globe className="w-10 h-10 text-gold" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Digital Website</h3>
                <p className="text-gray-400 font-light leading-relaxed mb-6">
                  Custom-made website built for your business
                </p>
                <ul className="space-y-3 mb-8 flex-grow">
                  <li className="flex items-start gap-2 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                    <span>Custom-made web design</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                    <span>Optimized for search engines</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                    <span>Fast loading speeds</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                    <span>Mobile-responsive on all devices</span>
                  </li>
                </ul>
                <div className="mt-auto pt-6 border-t border-gray-700">
                  <p className="text-2xl font-bold text-gold mb-4 text-center">Built to generate leads on autopilot</p>
                  <a
                    href="https://link.moonboyai.com/booking/moon-boy-ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      console.log('Button 1 clicked - Digital Website');
                      window.open('https://link.moonboyai.com/booking/moon-boy-ai', '_blank');
                      e.preventDefault();
                    }}
                    className="w-full py-3 px-6 bg-gradient-to-r from-gray-800 to-gray-900 text-white font-semibold rounded-lg border border-gold/30 hover:border-gold/60 transition-all duration-300 block text-center relative z-50 cursor-pointer"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            </div>

            {/* Card 2 - 24/7 Chat Assistant (Most Popular) */}
            <div className="relative pt-8">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gold text-black px-4 py-1 rounded-full text-xs font-bold shadow-lg shadow-gold/50">
                Most Popular
              </div>
              <div
                className="service-card group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full min-h-[580px]"
                style={{
                  borderColor: '#D4AF37',
                  borderWidth: '2px',
                  boxShadow: '0 0 30px rgba(212, 175, 55, 0.3)',
                }}
              >
                <div className="service-icon-wrapper mb-6">
                  <MessageSquare className="w-10 h-10 text-gold" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">AI Chat System</h3>
                <p className="text-gray-400 font-light leading-relaxed mb-6">
                  Smart bot that answers questions and books appointments instantly
                </p>
                <ul className="space-y-3 mb-8 flex-grow">
                  <li className="flex items-start gap-2 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                    <span>Instant responses 24/7</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                    <span>Books appointments automatically</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                    <span>Captures lead information</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                    <span>Works on any website (yours or theirs)</span>
                  </li>
                </ul>
                <div className="mt-auto pt-6 border-t border-gold/30">
                  <p className="text-2xl font-bold text-gold mb-4 text-center">Pre-qualifies every visitor instantly</p>
                  <a
                    href="https://link.moonboyai.com/booking/moon-boy-ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      console.log('Button 2 clicked - AI Chat System');
                      window.open('https://link.moonboyai.com/booking/moon-boy-ai', '_blank');
                      e.preventDefault();
                    }}
                    className="w-full py-3 px-6 bg-gradient-to-r from-gray-800 to-gray-900 text-white font-semibold rounded-lg border border-gold/30 hover:border-gold/60 transition-all duration-300 block text-center relative z-50 cursor-pointer"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            </div>

            {/* Card 3 - AI Voice Receptionist */}
            <div className="relative pt-8">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gold/20 text-gold px-3 py-1 rounded-full text-xs font-semibold border border-gold/50">
                Premium Solution
              </div>
              <div className="service-card group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full min-h-[580px]">
                <div className="service-icon-wrapper mb-6">
                  <Phone className="w-10 h-10 text-gold" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Missed Call Recovery System</h3>
                <p className="text-gray-400 font-light leading-relaxed mb-6">
                  AI agent that answers every call and schedules clients
                </p>
                <ul className="space-y-3 mb-8 flex-grow">
                  <li className="flex items-start gap-2 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                    <span>Answers calls 24/7</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                    <span>Natural voice conversations</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                    <span>Books appointments over phone</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                    <span>Never miss a lead again</span>
                  </li>
                </ul>
                <div className="mt-auto pt-6 border-t border-gray-700">
                  <p className="text-2xl font-bold text-gold mb-4 text-center">Never lose a high-value customer again</p>
                  <a
                    href="https://link.moonboyai.com/booking/moon-boy-ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      console.log('Button 3 clicked - Missed Call Recovery');
                      window.open('https://link.moonboyai.com/booking/moon-boy-ai', '_blank');
                      e.preventDefault();
                    }}
                    className="w-full py-3 px-6 bg-gradient-to-r from-gray-800 to-gray-900 text-white font-semibold rounded-lg border border-gold/30 hover:border-gold/60 transition-all duration-300 block text-center relative z-50 cursor-pointer"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-transition relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 stars-bg opacity-20"></div>
        <div className="floating-particles"></div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 glow-text-strong">
              How It <span className="text-gold">Works</span>
            </h2>
          </div>

          <div className="relative">
            <svg className="process-connector absolute inset-0 w-full h-full pointer-events-none hidden md:block" style={{ zIndex: 0 }}>
              <line x1="25%" y1="50%" x2="50%" y2="50%" className="process-line" />
              <line x1="50%" y1="50%" x2="75%" y2="50%" className="process-line" style={{ animationDelay: '0.5s' }} />
            </svg>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 relative z-10">
              <div
                className="process-card"
                style={{
                  transform: `translateY(${mousePosition.y * 3}px)`,
                }}
              >
                <div className="process-number">1</div>
                <div className="process-icon-wrapper">
                  <Search className="w-12 h-12 text-gold" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 glow-text">Discover</h3>
                <p className="text-gray-300 font-light leading-relaxed text-lg">
                  We learn your business and goals.
                </p>
              </div>

              <div
                className="process-card"
                style={{
                  transform: `translateY(${mousePosition.y * -3}px)`,
                }}
              >
                <div className="process-number">2</div>
                <div className="process-icon-wrapper">
                  <Wrench className="w-12 h-12 text-gold" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 glow-text">Build</h3>
                <p className="text-gray-300 font-light leading-relaxed text-lg">
                  We design your custom AI systems.
                </p>
              </div>

              <div
                className="process-card"
                style={{
                  transform: `translateY(${mousePosition.y * 3}px)`,
                }}
              >
                <div className="process-number">3</div>
                <div className="process-icon-wrapper">
                  <Zap className="w-12 h-12 text-gold" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 glow-text">Launch</h3>
                <p className="text-gray-300 font-light leading-relaxed text-lg">
                  You sit back while the system runs 24/7.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-transition relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 stars-bg opacity-20"></div>
        <div className="floating-particles"></div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 glow-text-strong">
              See What Our <span className="text-gold">Clients Say</span>
            </h2>
          </div>

          <div className="testimonial-carousel-container">
            <div className="testimonial-carousel">
              {testimonials.map((testimonial, index) => {
                const Icon = testimonial.icon;
                const isActive = index === currentTestimonial;
                const isPrev = index === (currentTestimonial - 1 + testimonials.length) % testimonials.length;
                const isNext = index === (currentTestimonial + 1) % testimonials.length;

                return (
                  <div
                    key={index}
                    className={`testimonial-card ${
                      isActive ? 'active' : isPrev ? 'prev' : isNext ? 'next' : 'hidden'
                    }`}
                  >
                    <div className="testimonial-icon-badge">
                      <Icon className="w-8 h-8 text-gold opacity-40" />
                    </div>
                    <div className="testimonial-content">
                      <p className="text-2xl md:text-3xl text-white font-light leading-relaxed mb-6 italic">
                        "{testimonial.text}"
                      </p>
                      <div className="testimonial-industry">
                        <span className="text-gold text-sm font-semibold tracking-wider uppercase">
                          {testimonial.industry}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="testimonial-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`testimonial-dot ${index === currentTestimonial ? 'active' : ''}`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-transition relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 stars-bg opacity-30"></div>
        <div className="floating-particles"></div>

        <div className="orbit-ring orbit-ring-1"></div>
        <div className="orbit-ring orbit-ring-2"></div>
        <div className="orbit-ring orbit-ring-3"></div>

        <div className="rocket-trail"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 glow-text-strong">
              Ready To Capture <span className="text-gold">Every Lead?</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed max-w-3xl mx-auto">
              Join Hawaii businesses already saving 15+ hours per week and recovering 30% more revenue with AI automation.
            </p>
          </div>

          <div className="cta-button-wrapper">
            <a href="https://link.moonboyai.com/booking/moon-boy-ai" target="_blank" rel="noopener noreferrer" className="cta-button group inline-block">
              <span className="cta-button-glow"></span>
              <span className="relative z-10 flex items-center gap-3 text-xl font-bold">
                Get Your Free Consultation
                <Rocket className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </span>
            </a>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-gray-400 text-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-gold" />
              <span>Free Consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-gold" />
              <span>Setup in 7-14 Days</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative py-16 px-6 overflow-hidden border-t border-gold/20">
        <div className="absolute inset-0 bg-black"></div>
        <div className="footer-glow-edge"></div>
        <div className="footer-stars"></div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="flex flex-col items-center justify-center gap-8 mb-8">
            <div className="flex items-center gap-8">
              <a
                href="https://www.instagram.com/moonboyaivisions/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="Instagram"
              >
                <Instagram className="w-7 h-7" />
              </a>
              <a
                href="https://www.linkedin.com/in/moonboy-ai-a92150375/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-7 h-7" />
              </a>
              <a
                href="mailto:themoonboyai@gmail.com"
                className="social-icon-link"
                aria-label="Email"
              >
                <Mail className="w-7 h-7" />
              </a>
            </div>
          </div>

          <div className="text-center">
            <p className="text-gray-400 text-sm font-light">
              © 2025 Moon Boy AI | Hawaii's First AI Automation Agency
            </p>
            <a
              href="/terms-and-privacy"
              className="text-gray-400 text-sm font-light hover:text-gold transition-colors duration-300 inline-block mt-2"
            >
              Terms & Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
