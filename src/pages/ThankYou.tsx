import { Sparkles, CheckCircle } from 'lucide-react';

export default function ThankYou() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 stars-bg opacity-30"></div>
      <div className="floating-particles"></div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <div className="thank-you-container">
          <div className="thank-you-icon-wrapper">
            <CheckCircle className="w-24 h-24 text-gold" />
            <Sparkles className="w-12 h-12 text-gold sparkle-1" />
            <Sparkles className="w-8 h-8 text-gold sparkle-2" />
            <Sparkles className="w-10 h-10 text-gold sparkle-3" />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 glow-text-strong">
            Thank You!
          </h1>

          <p className="text-2xl text-gray-300 font-light leading-relaxed mb-8">
            Your consultation request has been sent! A Moon Boy AI specialist will contact you shortly.
          </p>

          <p className="text-xl text-gold font-light mb-12 glow-text">
            Until then, keep reaching for the stars.
          </p>

          <a href="/" className="cta-button inline-block">
            Back to Homepage
          </a>
        </div>
      </div>
    </div>
  );
}
