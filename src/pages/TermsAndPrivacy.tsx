import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function TermsAndPrivacy() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-black min-h-screen overflow-x-hidden">
      <div className="absolute inset-0 stars-bg opacity-30"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gold hover:text-yellow-300 transition-colors duration-300 mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="font-light">Back to Home</span>
        </button>

        <div className="bg-black/60 backdrop-blur-sm border border-gold/20 rounded-2xl p-8 md:p-12 shadow-2xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center glow-text-strong">
            Terms & Privacy Policy
          </h1>

          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gold mb-6 glow-text">TERMS & CONDITIONS</h2>

            <div className="space-y-6 text-gray-300 leading-relaxed">
              <p className="text-sm text-gray-400">
                <strong>Effective Date:</strong> 11/20/25<br />
                <strong>Company:</strong> Moon Boy AI ("we," "our," "us")<br />
                <strong>Website:</strong> moonboyai.com
              </p>

              <p>
                By accessing or using our website, services, or products, you agree to the following Terms & Conditions. If you do not agree, please do not use our services.
              </p>

              <div className="space-y-8 mt-8">
                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Services</h3>
                  <p>
                    Moon Boy AI provides artificial intelligence solutions, marketing automation, and consulting services. We reserve the right to modify, expand, or discontinue any service at our discretion.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Eligibility</h3>
                  <p>
                    You must be at least 18 years old and legally able to enter into binding agreements to use our services. By engaging with Moon Boy AI, you confirm that you meet these requirements.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Client Responsibilities</h3>
                  <p className="mb-3">Clients agree to:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Provide accurate and complete information when requested.</li>
                    <li>Maintain timely communication with our team.</li>
                    <li>Ensure all necessary rights and permissions for any data, content, or accounts shared with us.</li>
                    <li>Comply with all applicable laws in connection with your use of our services.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Payments & Fees</h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>All fees must be paid in accordance with the pricing agreed upon in your proposal or contract.</li>
                    <li>Payments are due on the schedule outlined in your agreement.</li>
                    <li>Late payments may result in paused or terminated services.</li>
                    <li>All fees are non-refundable unless otherwise stated in writing.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Intellectual Property</h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>All intellectual property created by Moon Boy AI during the course of a project remains our property until full payment has been received.</li>
                    <li>Upon payment in full, you are granted a non-exclusive, non-transferable license to use deliverables for your business.</li>
                    <li>You may not copy, resell, or distribute our work without written consent.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Confidentiality</h3>
                  <p>
                    Both parties agree to keep confidential information private and not disclose it to third parties without written consent, except where required by law.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Limitation of Liability</h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Moon Boy AI is not liable for any indirect, incidental, or consequential damages.</li>
                    <li>We do not guarantee specific results from marketing, automation, or AI implementations, as outcomes depend on multiple external factors.</li>
                    <li>Our maximum liability will not exceed the fees paid to us for the service in question.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Termination</h3>
                  <p className="mb-3">We reserve the right to suspend or terminate services if:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>You breach these Terms.</li>
                    <li>Payments are overdue.</li>
                    <li>You engage in unlawful or unethical business practices.</li>
                  </ul>
                  <p className="mt-3">
                    You may terminate services by providing written notice, subject to any agreed contract terms.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Third-Party Tools & Integrations</h3>
                  <p>
                    We may use third-party platforms (e.g., Meta Ads, Google, Zapier, HighLevel, OpenAI, etc.) to deliver services. Moon Boy AI is not responsible for downtime, limitations, or changes within these third-party services.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Governing Law</h3>
                  <p>
                    These Terms are governed by the laws of the State of Hawaii, USA. Any disputes shall be handled in the appropriate courts of Hawaii.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Updates to Terms</h3>
                  <p>
                    We may update these Terms & Conditions from time to time. The latest version will always be posted on our website. Continued use of our services means you accept any changes.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gold mb-6 glow-text">PRIVACY POLICY</h2>

            <div className="space-y-6 text-gray-300 leading-relaxed">
              <p className="text-sm text-gray-400">
                <strong>Effective Date:</strong> 11/20/25
              </p>

              <p>
                Moon Boy AI ("we," "our," "us") respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you interact with our website, services, or communications.
              </p>

              <div className="space-y-8 mt-8">
                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Information We Collect</h3>
                  <p className="mb-3">We may collect:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Personal details (name, email, phone number, business information)</li>
                    <li>Information submitted through forms on our website</li>
                    <li>Payment information (if applicable)</li>
                    <li>Technical data such as IP address, browser type, and device information</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">How We Use Your Information</h3>
                  <p className="mb-3">Your information may be used to:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Provide and deliver our AI automation and marketing services</li>
                    <li>Respond to inquiries and support requests</li>
                    <li>Send appointment reminders, updates, and promotional offers via email or SMS</li>
                    <li>Improve website performance and user experience</li>
                    <li>Comply with legal and regulatory requirements</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">SMS & Email Communications</h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>By providing your phone number or email, you consent to receive communications from Moon Boy AI.</li>
                    <li>Standard message and data rates may apply</li>
                    <li>You may opt out at any time by replying STOP (SMS) or clicking unsubscribe (email)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Sharing of Information</h3>
                  <p className="mb-3">We do not sell or rent your personal information. We may share information with:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Service providers and partners needed to deliver our services (e.g., payment processors, communication platforms)</li>
                    <li>Legal authorities when required by law</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Data Security</h3>
                  <p>
                    We take reasonable precautions to protect your personal data. However, no online platform is 100% secure, and we cannot guarantee absolute protection.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Your Rights</h3>
                  <p className="mb-3">You may request to:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Access, update, or correct your personal information</li>
                    <li>Opt out of marketing communications</li>
                    <li>Request deletion of your data (subject to legal obligations)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Cookies & Tracking</h3>
                  <p>
                    Our website may use cookies and tracking technologies to enhance user experience and analyze traffic. You may disable cookies in your browser settings.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Third-Party Links</h3>
                  <p>
                    Our site may contain links to third-party websites. We are not responsible for their privacy practices or content.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gold mb-3 glow-text">Changes to This Policy</h3>
                  <p>
                    We may update this Privacy Policy from time to time. Updates will be posted on this page with a revised effective date.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="text-center pt-8 border-t border-gold/20">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gold to-yellow-600 text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-gold/50 transition-all duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TermsAndPrivacy;
