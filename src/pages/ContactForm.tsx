import { useState, FormEvent } from 'react';
import { Mail, Building, Phone, User, MessageSquare, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phoneNumber: '',
    serviceInterest: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const { error: submitError } = await supabase
        .from('contact_submissions')
        .insert([
          {
            full_name: formData.fullName,
            business_name: formData.businessName || null,
            email: formData.email,
            phone_number: formData.phoneNumber || null,
            service_interest: formData.serviceInterest,
            message: formData.message,
          },
        ]);

      if (submitError) throw submitError;

      window.location.href = '/thank-you';
    } catch (err) {
      console.error('Error submitting form:', err);
      setError('Failed to submit form. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 stars-bg opacity-30"></div>
      <div className="floating-particles"></div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-12 h-12 text-gold" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 glow-text-strong">
            Let's <span className="text-gold">Connect</span>
          </h1>
          <p className="text-xl text-gray-300 font-light">
            Ready to automate your business? Fill out the form below and our team will reach out shortly.
          </p>
        </div>

        <div className="contact-form-container">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="form-group">
              <label htmlFor="fullName" className="form-label">
                <User className="w-5 h-5" />
                Full Name *
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="John Doe"
              />
            </div>

            <div className="form-group">
              <label htmlFor="businessName" className="form-label">
                <Building className="w-5 h-5" />
                Business Name
              </label>
              <input
                type="text"
                id="businessName"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                className="form-input"
                placeholder="Acme Corp"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                <Mail className="w-5 h-5" />
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="john@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber" className="form-label">
                <Phone className="w-5 h-5" />
                Phone Number
              </label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                className="form-input"
                placeholder="(555) 123-4567"
              />
            </div>

            <div className="form-group">
              <label htmlFor="serviceInterest" className="form-label">
                <Sparkles className="w-5 h-5" />
                What Service Are You Interested In? *
              </label>
              <select
                id="serviceInterest"
                name="serviceInterest"
                value={formData.serviceInterest}
                onChange={handleChange}
                required
                className="form-input form-select"
              >
                <option value="">Select a service</option>
                <option value="AI Phone Robots">AI Phone Robots</option>
                <option value="Chat Widgets">Chat Widgets</option>
                <option value="Email Marketing">Email Marketing</option>
                <option value="Automations">Automations</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                <MessageSquare className="w-5 h-5" />
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="form-input form-textarea"
                placeholder="Tell us about your business and how we can help..."
              ></textarea>
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="cta-button w-full"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
